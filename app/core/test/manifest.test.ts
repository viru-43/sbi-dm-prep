import { describe, expect, it } from "vitest";
import { buildContentManifest, CONTENT_MANIFEST_PATH, ContentLoadError, memorySource, sha256Hex, verifyContent } from "../src/index.ts";
import { encoder, manifestFor, sourceWithManifest } from "./helpers.ts";

const files = {
  "academic/a.json": '{"a":1}',
  "study-course/b.md": "# B\n",
};

async function issuesOf(promise: Promise<unknown>) {
  try {
    await promise;
  } catch (error) {
    expect(error).toBeInstanceOf(ContentLoadError);
    return (error as ContentLoadError).issues;
  }
  throw new Error("expected a ContentLoadError");
}

describe("sha256Hex", () => {
  it("matches known digests", async () => {
    expect(await sha256Hex(new Uint8Array())).toBe("e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855");
    expect(await sha256Hex(encoder.encode("abc"))).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
  });
});

describe("verifyContent", () => {
  it("accepts files that match the manifest and serves their verified bytes", async () => {
    const verified = await verifyContent(await sourceWithManifest(files));
    expect(verified.paths).toEqual(["academic/a.json", "study-course/b.md"]);
    expect(new TextDecoder().decode(verified.read("academic/a.json"))).toBe('{"a":1}');
  });

  it("refuses to read a path that is not in the manifest", async () => {
    const verified = await verifyContent(await sourceWithManifest(files));
    expect(() => verified.read("academic/other.json")).toThrow(/UNLISTED_FILE.*not in content-manifest.json/);
  });

  it("fails on a hash mismatch, naming the path and both hashes", async () => {
    const manifest = await manifestFor(files);
    const tampered = { ...files, "academic/a.json": '{"a":2}' }; // same length, different bytes
    const source = memorySource({ ...tampered, [CONTENT_MANIFEST_PATH]: JSON.stringify(manifest) });
    const issues = await issuesOf(verifyContent(source));
    const expected = await sha256Hex(encoder.encode('{"a":1}'));
    const actual = await sha256Hex(encoder.encode('{"a":2}'));
    expect(issues).toEqual([
      { code: "HASH_MISMATCH", path: "academic/a.json", message: `sha256 is ${actual}, manifest expects ${expected}` },
    ]);
  });

  it("fails on a size mismatch", async () => {
    const manifest = await manifestFor(files);
    const source = memorySource({ ...files, "academic/a.json": '{"a":10}', [CONTENT_MANIFEST_PATH]: JSON.stringify(manifest) });
    const issues = await issuesOf(verifyContent(source));
    expect(issues).toHaveLength(1);
    expect(issues[0]).toMatchObject({ code: "SIZE_MISMATCH", path: "academic/a.json" });
    expect(issues[0]!.message).toContain("is 8 bytes, manifest says 7");
  });

  it("fails on an empty file even when the manifest records the empty hash", async () => {
    const issues = await issuesOf(verifyContent(await sourceWithManifest({ ...files, "academic/empty.csv": "" })));
    expect(issues).toEqual([{ code: "FILE_EMPTY", path: "academic/empty.csv", message: "is empty (0 bytes)" }]);
  });

  it("fails on a missing file", async () => {
    const manifest = await manifestFor(files);
    const source = memorySource({ "academic/a.json": files["academic/a.json"], [CONTENT_MANIFEST_PATH]: JSON.stringify(manifest) });
    const issues = await issuesOf(verifyContent(source));
    expect(issues).toEqual([expect.objectContaining({ code: "FILE_MISSING", path: "study-course/b.md" })]);
  });

  it("fails on a file under a content root that the manifest does not list", async () => {
    const manifest = await manifestFor(files);
    const source = memorySource({ ...files, "study-course/new.md": "x", [CONTENT_MANIFEST_PATH]: JSON.stringify(manifest) });
    const issues = await issuesOf(verifyContent(source));
    expect(issues).toEqual([expect.objectContaining({ code: "UNLISTED_FILE", path: "study-course/new.md" })]);
  });

  it("skips the unlisted-file check when the source cannot list files", async () => {
    const manifest = await manifestFor(files);
    const source = memorySource(
      { ...files, "study-course/new.md": "x", [CONTENT_MANIFEST_PATH]: JSON.stringify(manifest) },
      { listable: false },
    );
    await expect(verifyContent(source)).resolves.toBeDefined();
  });

  it("reports every problem at once", async () => {
    const manifest = await manifestFor({ ...files, "academic/c.txt": "c" });
    const source = memorySource({
      "academic/a.json": '{"a":2}',
      "study-course/b.md": "",
      "academic/extra.txt": "e",
      [CONTENT_MANIFEST_PATH]: JSON.stringify(manifest),
    });
    const codes = (await issuesOf(verifyContent(source))).map((i) => i.code).sort();
    expect(codes).toEqual(["FILE_EMPTY", "FILE_MISSING", "HASH_MISMATCH", "UNLISTED_FILE"]);
  });

  it("fails clearly when the manifest itself is missing, empty or not JSON", async () => {
    expect(await issuesOf(verifyContent(memorySource(files)))).toEqual([
      expect.objectContaining({ code: "FILE_MISSING", path: CONTENT_MANIFEST_PATH }),
    ]);
    expect(await issuesOf(verifyContent(memorySource({ [CONTENT_MANIFEST_PATH]: "" })))).toEqual([
      { code: "FILE_EMPTY", path: CONTENT_MANIFEST_PATH, message: "is empty" },
    ]);
    expect(await issuesOf(verifyContent(memorySource({ [CONTENT_MANIFEST_PATH]: "{" })))).toEqual([
      expect.objectContaining({ code: "PARSE_ERROR", path: CONTENT_MANIFEST_PATH }),
    ]);
  });

  it.each([
    ["a bad hash", (m: any) => (m.files[0].sha256 = "XYZ"), "sha256"],
    ["a duplicate path", (m: any) => m.files.push({ ...m.files[0] }), "duplicate path"],
    ["a .. segment", (m: any) => (m.files[0].path = "academic/../secret.txt"), ". or .."],
    ["a path outside the roots", (m: any) => (m.files[0].path = "app/core/x.ts"), "under academic/ or study-course/"],
    ["a wrong file_count", (m: any) => (m.file_count = 99), "file_count"],
    ["a wrong algorithm", (m: any) => (m.algorithm = "md5"), "algorithm"],
  ])("rejects a manifest with %s", async (_label, edit, message) => {
    const manifest = await manifestFor(files);
    edit(manifest);
    const issues = await issuesOf(verifyContent(memorySource({ ...files, [CONTENT_MANIFEST_PATH]: JSON.stringify(manifest) })));
    expect(issues.every((i) => i.code === "MANIFEST_INVALID")).toBe(true);
    expect(issues.map((i) => i.message).join("\n")).toContain(message);
  });
});

describe("buildContentManifest", () => {
  const files = [
    { path: "study-course/b.md", bytes: encoder.encode("bee") },
    { path: "academic/a.json", bytes: encoder.encode("{}") },
  ];

  it("lists every file sorted by path, with size and SHA-256, in a manifest verifyContent accepts", async () => {
    const manifest = await buildContentManifest(files, "2026-12-06T00:00:00.000Z");
    expect(manifest).toMatchObject({ algorithm: "sha256", roots: ["academic", "study-course"], file_count: 2, generated: "2026-12-06T00:00:00.000Z" });
    expect(manifest.files).toEqual([
      { path: "academic/a.json", bytes: 2, sha256: await sha256Hex(encoder.encode("{}")) },
      { path: "study-course/b.md", bytes: 3, sha256: await sha256Hex(encoder.encode("bee")) },
    ]);
    const source = memorySource({ ...Object.fromEntries(files.map((f) => [f.path, f.bytes])), [CONTENT_MANIFEST_PATH]: JSON.stringify(manifest) });
    expect((await verifyContent(source)).paths).toEqual(["academic/a.json", "study-course/b.md"]);
  });

  it("refuses paths outside the content roots, duplicates and empty files", async () => {
    await expect(buildContentManifest([{ path: "app/x.ts", bytes: encoder.encode("x") }], "t")).rejects.toThrow(ContentLoadError);
    await expect(buildContentManifest([...files, files[0]!], "t")).rejects.toThrow("is listed twice");
    await expect(buildContentManifest([{ path: "academic/e.md", bytes: new Uint8Array() }], "t")).rejects.toThrow("is empty");
  });
});
