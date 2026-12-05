import { fail } from "./errors.ts";

const decoder = new TextDecoder("utf-8", { fatal: true });

/** Decodes strict UTF-8. Invalid bytes are a PARSE_ERROR naming the file. */
export function decodeUtf8(bytes: Uint8Array, path: string): string {
  try {
    return decoder.decode(bytes);
  } catch {
    return fail("PARSE_ERROR", path, "is not valid UTF-8");
  }
}

/** Parses JSON. A syntax error is a PARSE_ERROR naming the file. */
export function parseJson(text: string, path: string): unknown {
  try {
    return JSON.parse(text) as unknown;
  } catch (error) {
    return fail("PARSE_ERROR", path, `is not valid JSON (${error instanceof Error ? error.message : String(error)})`);
  }
}
