// Regenerates content-manifest.json from every file under academic/ and study-course/.
// Usage: node node/manifest-cli.ts --inputs-changed-on-purpose [repoRoot]
// Run it only when the user says the inputs were updated on purpose (CLAUDE.md). It reads the
// inputs and writes nothing but content-manifest.json at the repo root.
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { buildContentManifest, CONTENT_MANIFEST_PATH, CONTENT_ROOTS } from "../src/index.ts";
import { createFsSource, defaultRepoRoot } from "./fs-source.ts";

const CONFIRM = "--inputs-changed-on-purpose";
const args = process.argv.slice(2);

if (!args.includes(CONFIRM)) {
  console.error(`Refusing to regenerate ${CONTENT_MANIFEST_PATH}: a hash mismatch must be reported, not "fixed".`);
  console.error(`Pass ${CONFIRM} only when the inputs were updated on purpose.`);
  process.exitCode = 1;
} else {
  const root = args.find((a) => a !== CONFIRM) ?? defaultRepoRoot;
  const source = createFsSource(root);
  const paths = await source.listFiles!(CONTENT_ROOTS);
  const files = await Promise.all(paths.map(async (path) => ({ path, bytes: await source.readFile(path) })));
  const manifest = await buildContentManifest(files, new Date().toISOString());
  await writeFile(join(root, CONTENT_MANIFEST_PATH), `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  console.log(`Wrote ${CONTENT_MANIFEST_PATH}: ${manifest.file_count} files.`);
}
