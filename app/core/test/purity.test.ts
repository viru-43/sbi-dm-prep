import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const srcDir = fileURLToPath(new URL("../src/", import.meta.url));
const NODE_BUILTINS = ["fs", "path", "os", "crypto", "child_process", "url", "process", "buffer", "stream", "worker_threads"];
const FORBIDDEN = [
  /from\s+["']node:/,
  /import\s*\(\s*["']node:/,
  /\brequire\s*\(/,
  new RegExp(`from\\s+["'](${NODE_BUILTINS.join("|")})(/[^"']*)?["']`),
  /\bprocess\./,
];

describe("app/core/src purity", () => {
  it("uses no Node APIs, so it can run in the browser and the server alike", async () => {
    const entries = await readdir(srcDir, { recursive: true, withFileTypes: true });
    const files = entries.filter((e) => e.isFile() && e.name.endsWith(".ts"));
    expect(files.length).toBeGreaterThan(10);
    const offenders: string[] = [];
    for (const entry of files) {
      const text = await readFile(join(entry.parentPath, entry.name), "utf8");
      for (const pattern of FORBIDDEN) if (pattern.test(text)) offenders.push(`${entry.name}: ${pattern}`);
    }
    expect(offenders).toEqual([]);
  });
});
