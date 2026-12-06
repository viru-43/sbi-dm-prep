// Starts the local study API: node src/main.ts (or npm start at the repo root).
import { buildContentReport, ContentLoadError, loadContent } from "@sbi-dm/core";
import { createFsSource } from "@sbi-dm/core/node";
import { buildApp } from "./app.ts";
import { loadConfig } from "./config.ts";
import { migrate, openDatabase } from "./db.ts";

try {
  const config = loadConfig();
  // Verifies every content file against content-manifest.json before anything is served.
  const content = await loadContent(createFsSource(config.repoRoot));
  const db = openDatabase(config.dbPath);
  const applied = migrate(db);
  const app = await buildApp({ content, db, mode: config.mode, examDate: config.examDate, dataDir: config.dataDir });
  await app.listen({ host: config.host, port: config.port });

  const modeNote =
    config.mode === "pilot_review"
      ? "pilot_review (DRAFT_FOR_REVIEW items are served and labelled)"
      : "production (only APPROVED items are served)";
  console.log(`Mode: ${modeNote}`);
  console.log(`URL:  http://${config.host}:${config.port}`);
  console.log(`Data: ${config.dbPath}${applied.length > 0 ? ` (applied ${applied.join(", ")})` : ""}`);
  console.log(`Exam date: ${config.examDate ?? "not set (no exam-date compression)"}`);
  const report = buildContentReport(content);
  console.log(
    `Content: ${report.modules.length} modules, ${report.lessonTotal} lessons, ${report.itemTotal} items ` +
      `(${report.servable[config.mode]} servable in ${config.mode} mode)`,
  );
} catch (error) {
  console.error(error instanceof ContentLoadError || error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
