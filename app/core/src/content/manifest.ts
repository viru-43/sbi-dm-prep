import { z } from "zod";
import { type ContentIssue, fail, throwIfIssues, zodIssues } from "./errors.ts";
import { sha256Hex } from "./hash.ts";
import { CONTENT_MANIFEST_PATH, CONTENT_ROOTS } from "./paths.ts";
import type { ContentSource } from "./source.ts";
import { decodeUtf8, parseJson } from "./text.ts";

const SAFE_PATH = new RegExp(`^(${CONTENT_ROOTS.join("|")})(/[^/\\\\]+)+$`);

const manifestEntrySchema = z.object({
  path: z
    .string()
    .regex(SAFE_PATH, "must be a relative POSIX path under academic/ or study-course/")
    .refine((p) => !p.split("/").some((s) => s === "." || s === ".."), "must not contain . or .. segments"),
  bytes: z.int().nonnegative(),
  sha256: z.string().regex(/^[0-9a-f]{64}$/, "must be 64 lowercase hex characters"),
});

export const contentManifestSchema = z
  .looseObject({
    algorithm: z.literal("sha256"),
    roots: z.array(z.string()),
    file_count: z.int().nonnegative(),
    files: z.array(manifestEntrySchema).min(1),
  })
  .superRefine((m, ctx) => {
    if (m.file_count !== m.files.length) {
      ctx.addIssue({
        code: "custom",
        path: ["file_count"],
        message: `is ${m.file_count} but files lists ${m.files.length}`,
      });
    }
    const roots = [...m.roots].sort().join(",");
    if (roots !== [...CONTENT_ROOTS].sort().join(",")) {
      ctx.addIssue({ code: "custom", path: ["roots"], message: `must be ${CONTENT_ROOTS.join(" and ")}` });
    }
    const seen = new Set<string>();
    m.files.forEach((f, i) => {
      if (seen.has(f.path)) {
        ctx.addIssue({ code: "custom", path: ["files", i, "path"], message: `duplicate path ${f.path}` });
      }
      seen.add(f.path);
    });
  });

export type ContentManifest = z.infer<typeof contentManifestSchema>;
export type ContentManifestEntry = ContentManifest["files"][number];

/** Content whose bytes all matched the manifest. Reads come from these verified bytes only. */
export interface VerifiedContent {
  readonly manifest: ContentManifest;
  readonly paths: readonly string[];
  /** Returns the verified bytes of a manifest-listed file. Any other path is refused. */
  read(path: string): Uint8Array;
  sha256(path: string): string;
}

async function tryRead(source: ContentSource, path: string): Promise<Uint8Array | Error> {
  try {
    return await source.readFile(path);
  } catch (error) {
    return error instanceof Error ? error : new Error(String(error));
  }
}

/**
 * Reads content-manifest.json and every file it lists, and checks each file is non-empty and
 * matches the recorded size and SHA-256. If the source can list files, any file under the
 * content roots that the manifest does not list is also an error. Every problem is collected
 * and thrown together as one ContentLoadError.
 */
export async function verifyContent(source: ContentSource): Promise<VerifiedContent> {
  const manifestBytes = await tryRead(source, CONTENT_MANIFEST_PATH);
  if (manifestBytes instanceof Error) {
    fail("FILE_MISSING", CONTENT_MANIFEST_PATH, `cannot be read (${manifestBytes.message})`);
  }
  if (manifestBytes.length === 0) fail("FILE_EMPTY", CONTENT_MANIFEST_PATH, "is empty");

  const raw = parseJson(decodeUtf8(manifestBytes, CONTENT_MANIFEST_PATH), CONTENT_MANIFEST_PATH);
  const parsed = contentManifestSchema.safeParse(raw);
  if (!parsed.success) throwIfIssues(zodIssues(parsed.error, CONTENT_MANIFEST_PATH, "MANIFEST_INVALID"));
  const manifest = parsed.data as ContentManifest;

  const issues: ContentIssue[] = [];
  const verified = new Map<string, { bytes: Uint8Array; sha256: string }>();
  const reads = await Promise.all(manifest.files.map((entry) => tryRead(source, entry.path)));

  for (const [index, entry] of manifest.files.entries()) {
    const bytes = reads[index]!;
    if (bytes instanceof Error) {
      issues.push({ code: "FILE_MISSING", path: entry.path, message: `cannot be read (${bytes.message})` });
      continue;
    }
    if (bytes.length === 0) {
      issues.push({ code: "FILE_EMPTY", path: entry.path, message: "is empty (0 bytes)" });
      continue;
    }
    const actual = await sha256Hex(bytes);
    if (bytes.length !== entry.bytes) {
      issues.push({
        code: "SIZE_MISMATCH",
        path: entry.path,
        message: `is ${bytes.length} bytes, manifest says ${entry.bytes} (sha256 ${actual}, expected ${entry.sha256})`,
      });
    } else if (actual !== entry.sha256) {
      issues.push({
        code: "HASH_MISMATCH",
        path: entry.path,
        message: `sha256 is ${actual}, manifest expects ${entry.sha256}`,
      });
    } else {
      verified.set(entry.path, { bytes, sha256: actual });
    }
  }

  if (source.listFiles) {
    const listed = new Set(manifest.files.map((f) => f.path));
    for (const path of await source.listFiles(CONTENT_ROOTS)) {
      if (!listed.has(path)) {
        issues.push({ code: "UNLISTED_FILE", path, message: "is under a content root but not in content-manifest.json" });
      }
    }
  }

  throwIfIssues(issues);

  return {
    manifest,
    paths: manifest.files.map((f) => f.path),
    read(path) {
      const found = verified.get(path);
      if (!found) fail("UNLISTED_FILE", path, "is not in content-manifest.json, so it will not be read");
      return found.bytes;
    },
    sha256(path) {
      const found = verified.get(path);
      if (!found) fail("UNLISTED_FILE", path, "is not in content-manifest.json");
      return found.sha256;
    },
  };
}

export const CONTENT_MANIFEST_DESCRIPTION =
  "SHA-256 of every file under academic/ and study-course/ (read-only inputs), hashed as raw bytes.";

/**
 * Builds the content-manifest.json object for the given input files: sorted by path, each with
 * its size and SHA-256 of the raw bytes. Pure: the caller reads the files and writes the result.
 * Every path must be under a content root; an empty file or a duplicate path is refused, because
 * verifyContent would reject the manifest anyway.
 */
export async function buildContentManifest(
  files: readonly { readonly path: string; readonly bytes: Uint8Array }[],
  generated: string,
): Promise<ContentManifest & { description: string; generated: string }> {
  const issues: ContentIssue[] = [];
  const seen = new Set<string>();
  for (const { path, bytes } of files) {
    const entry = manifestEntrySchema.shape.path.safeParse(path);
    if (!entry.success) issues.push({ code: "MANIFEST_INVALID", path, message: entry.error.issues[0]?.message ?? "invalid path" });
    if (seen.has(path)) issues.push({ code: "MANIFEST_INVALID", path, message: "is listed twice" });
    if (bytes.length === 0) issues.push({ code: "FILE_EMPTY", path, message: "is empty (0 bytes)" });
    seen.add(path);
  }
  if (files.length === 0) issues.push({ code: "MANIFEST_INVALID", path: CONTENT_MANIFEST_PATH, message: "no input files to list" });
  throwIfIssues(issues);

  const sorted = [...files].sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  const entries = await Promise.all(sorted.map(async ({ path, bytes }) => ({ path, bytes: bytes.length, sha256: await sha256Hex(bytes) })));
  return {
    description: CONTENT_MANIFEST_DESCRIPTION,
    generated,
    algorithm: "sha256",
    roots: [...CONTENT_ROOTS],
    file_count: entries.length,
    files: entries,
  };
}
