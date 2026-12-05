import { readdir, readFile } from "node:fs/promises";
import { isAbsolute, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import type { ContentSource } from "../src/index.ts";

/** The repo root, three levels up from app/core/node/. */
export const defaultRepoRoot = fileURLToPath(new URL("../../../", import.meta.url));

function assertInside(path: string): void {
  if (isAbsolute(path) || path.includes("\\") || path.split("/").some((s) => s === ".." || s === "")) {
    throw new Error(`refusing to read outside the repo root: ${path}`);
  }
}

/** A read-only ContentSource over the file system, rooted at the repo root. */
export function createFsSource(root: string = defaultRepoRoot): ContentSource {
  return {
    async readFile(path) {
      assertInside(path);
      const buffer = await readFile(join(root, path));
      return new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    },
    async listFiles(roots) {
      const found: string[] = [];
      for (const top of roots) {
        assertInside(top);
        const entries = await readdir(join(root, top), { recursive: true, withFileTypes: true });
        for (const entry of entries) {
          if (entry.isFile()) found.push(relative(root, join(entry.parentPath, entry.name)).split(sep).join("/"));
        }
      }
      return found.sort();
    },
  };
}
