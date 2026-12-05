// Prints the content report. Usage: node node/report-cli.ts [repoRoot]
import { buildContentReport, ContentLoadError, formatContentReport, loadContent } from "../src/index.ts";
import { createFsSource, defaultRepoRoot } from "./fs-source.ts";

const root = process.argv[2] ?? defaultRepoRoot;

try {
  const content = await loadContent(createFsSource(root));
  console.log(formatContentReport(buildContentReport(content)));
} catch (error) {
  if (!(error instanceof ContentLoadError)) throw error;
  console.error(error.message);
  process.exitCode = 1;
}
