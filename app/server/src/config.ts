import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parseEnv } from "node:util";
import { dayNumber, parseServingMode, type ServingMode } from "@sbi-dm/core";
import { defaultRepoRoot } from "@sbi-dm/core/node";

export interface ServerConfig {
  readonly mode: ServingMode;
  /** YYYY-MM-DD, or null for no exam-date compression. */
  readonly examDate: string | null;
  readonly host: string;
  readonly port: number;
  readonly repoRoot: string;
  readonly dataDir: string;
  readonly dbPath: string;
}

/**
 * Reads settings from `.env` at the repo root (if present), overridden by real environment
 * variables. APP_MODE defaults to production; an invalid APP_MODE, EXAM_DATE or PORT throws.
 */
export function loadConfig(
  options: { repoRoot?: string; env?: Readonly<Record<string, string | undefined>> } = {},
): ServerConfig {
  const repoRoot = options.repoRoot ?? defaultRepoRoot;
  const envFile = join(repoRoot, ".env");
  const fromFile = existsSync(envFile) ? parseEnv(readFileSync(envFile, "utf8")) : {};
  const fromProcess = options.env ?? process.env;
  const get = (name: string): string | undefined => {
    const value = fromProcess[name] ?? fromFile[name];
    return value === undefined || value.trim() === "" ? undefined : value.trim();
  };

  const mode = parseServingMode(get("APP_MODE"));

  const examDate = get("EXAM_DATE") ?? null;
  if (examDate !== null) {
    try {
      dayNumber(examDate);
    } catch {
      throw new Error(`EXAM_DATE must be a YYYY-MM-DD date, not "${examDate}"`);
    }
  }

  const portText = get("PORT") ?? "3000";
  const port = Number(portText);
  if (!/^\d+$/.test(portText) || port < 1 || port > 65535) throw new Error(`PORT must be 1-65535, not "${portText}"`);

  const dataDir = join(repoRoot, "app", "data");
  return { mode, examDate, host: "127.0.0.1", port, repoRoot, dataDir, dbPath: join(dataDir, "study.db") };
}
