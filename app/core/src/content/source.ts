/**
 * Where content bytes come from. Core never touches the file system itself: a Node adapter
 * (`@sbi-dm/core/node`) or an in-memory source is passed in. A source only reads.
 */
export interface ContentSource {
  /** Reads a file by its repo-relative POSIX path. Rejects if the file cannot be read. */
  readFile(path: string): Promise<Uint8Array>;
  /** Lists every file under the given roots as repo-relative POSIX paths. Optional. */
  listFiles?(roots: readonly string[]): Promise<string[]>;
}

/** An in-memory source, for tests and for content already held in memory. */
export function memorySource(
  files: Readonly<Record<string, Uint8Array | string>>,
  options: { listable?: boolean } = {},
): ContentSource {
  const encoder = new TextEncoder();
  const bytes = new Map<string, Uint8Array>(
    Object.entries(files).map(([path, value]) => [path, typeof value === "string" ? encoder.encode(value) : value]),
  );
  const source: ContentSource = {
    async readFile(path) {
      const found = bytes.get(path);
      if (!found) throw new Error(`no such file: ${path}`);
      return found;
    },
  };
  if (options.listable ?? true) {
    source.listFiles = async (roots) =>
      [...bytes.keys()].filter((path) => roots.some((root) => path.startsWith(`${root}/`))).sort();
  }
  return source;
}
