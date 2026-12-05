import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { CONTENT_MANIFEST_PATH, type ContentSource, memorySource, sha256Hex } from "../src/index.ts";
import { defaultRepoRoot } from "../node/index.ts";

export const encoder = new TextEncoder();
export const decoder = new TextDecoder();

export type FileMap = Record<string, Uint8Array>;

const toBytes = (v: Uint8Array | string) => (typeof v === "string" ? encoder.encode(v) : v);

/** Builds a content-manifest.json for the given files, hashing them as they are. */
export async function manifestFor(files: Record<string, Uint8Array | string>): Promise<Record<string, unknown>> {
  const entries = await Promise.all(
    Object.entries(files)
      .sort(([a], [b]) => (a < b ? -1 : 1))
      .map(async ([path, value]) => {
        const bytes = toBytes(value);
        return { path, bytes: bytes.length, sha256: await sha256Hex(bytes) };
      }),
  );
  return { algorithm: "sha256", roots: ["academic", "study-course"], file_count: entries.length, files: entries };
}

/** An in-memory source holding the files plus a manifest that matches them. */
export async function sourceWithManifest(
  files: Record<string, Uint8Array | string>,
  options: { listable?: boolean } = {},
): Promise<ContentSource> {
  const manifest = await manifestFor(files);
  return memorySource({ ...files, [CONTENT_MANIFEST_PATH]: JSON.stringify(manifest) }, options);
}

/** Reads (never writes) the real manifest-listed content files into memory. */
export async function readRealContent(): Promise<FileMap> {
  const manifest = JSON.parse(await readFile(join(defaultRepoRoot, CONTENT_MANIFEST_PATH), "utf8")) as {
    files: { path: string }[];
  };
  const files: FileMap = {};
  for (const { path } of manifest.files) files[path] = new Uint8Array(await readFile(join(defaultRepoRoot, path)));
  return files;
}

/** Returns a copy of `files` with one JSON file changed by `edit`. */
export function editJson(files: FileMap, path: string, edit: (data: any) => void): FileMap {
  const data = JSON.parse(decoder.decode(files[path]));
  edit(data);
  return { ...files, [path]: encoder.encode(JSON.stringify(data, null, 2)) };
}

/** Returns a copy of `files` with one text file changed by `edit`. */
export function editText(files: FileMap, path: string, edit: (text: string) => string): FileMap {
  return { ...files, [path]: encoder.encode(edit(decoder.decode(files[path]))) };
}

/** A valid 5-option item, shaped like the pilot author records. */
export function validItem(): Record<string, any> {
  return {
    item_id: "IT-10001",
    microtopic_id: "S2.A.1.04",
    bullet_id: "S2.A.1",
    section_id: "S2",
    stem: "What does the 70B in a 70B model refer to?",
    options: ["Context window size", "Vocabulary size", "Corpus size", "Requests per day", "Learned parameters"],
    answer_index: 4,
    drop_if_4: 3,
    difficulty: "D1",
    cognitive_level: "L1",
    qbank_tier: "FOUNDATION",
    classification: "OFFICIAL_EXPLICIT",
    banking_context: false,
    source_basis: "ORIGINAL",
    explanation: "It counts learned parameters.",
    distractor_rationales: { "0": "a", "1": "b", "2": "c", "3": "d" },
    reference_source_ids: ["SRC-093"],
    four_option_variant: {
      options: ["Vocabulary size", "Corpus size", "Learned parameters", "Context window size"],
      answer_index: 2,
      derived_from: "IT-10001",
      shuffle_seed: "IT-10001-4opt",
    },
    stage: "PRACTICE-M09-PILOT",
    status: "DRAFT_FOR_REVIEW",
    as_of_date: "2026-12-05",
    author: "author",
    reviewer: null,
    practice_set_id: "PS-M09-U1",
    set_position: 1,
    lesson_ref: "pilot_learning_notes.md Lesson 1.2",
  };
}
