import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { DatabaseSync } from "node:sqlite";
import type { FastifyInstance } from "fastify";
import { type LoadedContent, loadContent, type ServingMode } from "@sbi-dm/core";
import { createFsSource } from "@sbi-dm/core/node";
import { buildApp } from "../src/app.ts";
import { migrate, openDatabase } from "../src/db.ts";

let contentPromise: Promise<LoadedContent> | undefined;

/** The real, verified content (read-only), loaded once per test file. */
export function realContent(): Promise<LoadedContent> {
  contentPromise ??= loadContent(createFsSource());
  return contentPromise;
}

export interface TestApp {
  readonly app: FastifyInstance;
  readonly db: DatabaseSync;
  readonly content: LoadedContent;
  readonly dataDir: string;
  /** Moves the clock forward by whole days. */
  advanceDays(days: number): void;
  get(url: string): Promise<{ status: number; body: any }>;
  post(url: string, payload?: unknown): Promise<{ status: number; body: any }>;
  patch(url: string, payload?: unknown): Promise<{ status: number; body: any }>;
}

/** An app on a fresh in-memory database, with a clock starting at 2026-12-05 10:00 local time. */
export async function makeApp(
  options: { mode?: ServingMode; examDate?: string | null; start?: string } = {},
): Promise<TestApp> {
  const content = await realContent();
  const db = openDatabase(":memory:");
  migrate(db);
  let now = new Date(options.start ?? "2026-12-05T10:00:00");
  const dataDir = mkdtempSync(join(tmpdir(), "sbi-dm-test-"));
  const app = await buildApp({
    content,
    db,
    mode: options.mode ?? "pilot_review",
    examDate: options.examDate ?? null,
    dataDir,
    clock: () => new Date(now),
  });
  const send = async (method: "GET" | "POST" | "PATCH", url: string, payload?: unknown) => {
    const response = await app.inject(payload === undefined ? { method, url } : { method, url, payload: payload as object });
    return { status: response.statusCode, body: response.headers["content-type"]?.includes("json") ? response.json() : response.body };
  };
  return {
    app,
    db,
    content,
    dataDir,
    advanceDays(days) {
      now = new Date(now.getTime() + days * 86_400_000);
    },
    get: (url) => send("GET", url),
    post: (url, payload) => send("POST", url, payload ?? {}),
    patch: (url, payload) => send("PATCH", url, payload ?? {}),
  };
}

/** Answers the next question in a set, choosing the correct option or the first wrong one. */
export async function answerNext(
  t: TestApp,
  setId: string,
  answer: { correct: boolean; seconds?: number; confidence?: "sure" | "unsure" | "guess"; options?: 4 | 5; recognisedAfterReveal?: boolean },
): Promise<{ question: any; result: any }> {
  const question = (await t.get(`/api/practice-sets/${setId}/next${answer.options ? `?options=${answer.options}` : ""}`)).body;
  if (question.done) throw new Error(`no question: ${question.reason}`);
  const item = t.content.pilotItems.find((i) => i.item_id === question.itemId)!;
  const key = item.options[item.answer_index];
  const keyIndex = question.options.indexOf(key);
  const chosen = answer.correct ? keyIndex : keyIndex === 0 ? 1 : 0;
  const result = await t.post("/api/answers", {
    itemId: question.itemId,
    chosen,
    optionsServed: question.optionCount,
    seconds: answer.seconds ?? 30,
    confidence: answer.confidence ?? "sure",
    ...(answer.recognisedAfterReveal === undefined ? {} : { recognisedAfterReveal: answer.recognisedAfterReveal }),
  });
  return { question, result: result.body };
}
