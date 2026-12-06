import { copyFileSync, existsSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { loadConfig } from "../src/config.ts";
import { defaultMigrationsDir, migrate, openDatabase } from "../src/db.ts";

const tempRoot = (envText?: string) => {
  const root = mkdtempSync(join(tmpdir(), "sbi-dm-config-"));
  if (envText !== undefined) writeFileSync(join(root, ".env"), envText);
  return root;
};

describe("loadConfig", () => {
  it("defaults to production with no .env and no environment variables", () => {
    const root = tempRoot();
    expect(loadConfig({ repoRoot: root, env: {} })).toEqual({
      mode: "production",
      examDate: null,
      host: "127.0.0.1",
      port: 3000,
      repoRoot: root,
      dataDir: join(root, "app", "data"),
      dbPath: join(root, "app", "data", "study.db"),
    });
  });

  it("reads APP_MODE, EXAM_DATE and PORT from .env, ignoring comments and empty values", () => {
    const root = tempRoot("# comment\nAPP_MODE=pilot_review\nEXAM_DATE=2027-01-10\nPORT=4100\n");
    expect(loadConfig({ repoRoot: root, env: {} })).toMatchObject({ mode: "pilot_review", examDate: "2027-01-10", port: 4100 });
    expect(loadConfig({ repoRoot: tempRoot("APP_MODE=\nEXAM_DATE=\n"), env: {} })).toMatchObject({ mode: "production", examDate: null });
  });

  it("lets real environment variables override .env", () => {
    const root = tempRoot("APP_MODE=pilot_review\n");
    expect(loadConfig({ repoRoot: root, env: { APP_MODE: "production" } }).mode).toBe("production");
  });

  it("rejects an invalid APP_MODE, EXAM_DATE or PORT", () => {
    expect(() => loadConfig({ repoRoot: tempRoot("APP_MODE=pilot\n"), env: {} })).toThrow('APP_MODE must be "production" or "pilot_review"');
    expect(() => loadConfig({ repoRoot: tempRoot("EXAM_DATE=10-01-2027\n"), env: {} })).toThrow("EXAM_DATE must be a YYYY-MM-DD date");
    expect(() => loadConfig({ repoRoot: tempRoot("EXAM_DATE=2027-02-30\n"), env: {} })).toThrow("EXAM_DATE must be a YYYY-MM-DD date");
    expect(() => loadConfig({ repoRoot: tempRoot("PORT=99999\n"), env: {} })).toThrow("PORT must be 1-65535");
  });
});

describe("database and migrations", () => {
  const tables = (db: ReturnType<typeof openDatabase>) =>
    (db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name").all() as { name: string }[]).map((r) => r.name);

  it("creates every table, and a second run applies nothing", () => {
    const db = openDatabase(":memory:");
    expect(migrate(db)).toEqual(["001_initial.sql", "002_recognised_and_card_before.sql", "003_module_scoped_lessons.sql"]);
    expect(tables(db)).toEqual([
      "attempts",
      "item_flags",
      "lesson_progress",
      "microtopic_state",
      "mistakes",
      "review_schedule",
      "schema_migrations",
    ]);
    expect(migrate(db)).toEqual([]);
  });

  it("moves lesson progress recorded before modules existed to M09 keys, once", () => {
    const db = openDatabase(":memory:");
    // The database as it was before 003: migrated from a folder holding only 001 and 002.
    const before = mkdtempSync(join(tmpdir(), "sbi-dm-migrations-"));
    for (const file of ["001_initial.sql", "002_recognised_and_card_before.sql"]) copyFileSync(join(defaultMigrationsDir, file), join(before, file));
    migrate(db, before);
    const insert = db.prepare("INSERT INTO lesson_progress (lesson_id, lesson_ref, studied_at) VALUES (?, ?, ?)");
    insert.run("0.3", "Bridge 0.3", "2026-12-04T09:00:00.000Z");
    insert.run("1.2", "Lesson 1.2", "2026-12-05T09:00:00.000Z");
    insert.run("M06-1.1", "Lesson 1.1", "2026-12-05T10:00:00.000Z");
    expect(migrate(db)).toEqual(["003_module_scoped_lessons.sql"]);
    expect(db.prepare("SELECT lesson_id, studied_at FROM lesson_progress ORDER BY lesson_id").all()).toEqual([
      { lesson_id: "M06-1.1", studied_at: "2026-12-05T10:00:00.000Z" },
      { lesson_id: "M09-0.3", studied_at: "2026-12-04T09:00:00.000Z" },
      { lesson_id: "M09-1.2", studied_at: "2026-12-05T09:00:00.000Z" },
    ]);
    expect(migrate(db)).toEqual([]);
  });

  it("creates the database file and its folder on first open", () => {
    const path = join(mkdtempSync(join(tmpdir(), "sbi-dm-db-")), "data", "study.db");
    const db = openDatabase(path);
    migrate(db);
    db.close();
    expect(existsSync(path)).toBe(true);
    const again = openDatabase(path);
    expect(migrate(again)).toEqual([]);
    again.close();
  });

  it("rolls back a failing migration and names it", () => {
    const dir = mkdtempSync(join(tmpdir(), "sbi-dm-mig-"));
    writeFileSync(join(dir, "001_ok.sql"), "CREATE TABLE a (x INTEGER) STRICT;");
    writeFileSync(join(dir, "002_bad.sql"), "CREATE TABLE b (x INTEGER) STRICT; INSERT INTO nowhere VALUES (1);");
    const db = openDatabase(":memory:");
    expect(() => migrate(db, dir)).toThrow(/migration 002_bad\.sql failed/);
    expect(tables(db)).toEqual(["a", "schema_migrations"]);
  });

  it("enforces column checks and foreign keys", () => {
    const db = openDatabase(":memory:");
    migrate(db);
    expect(() => db.prepare("INSERT INTO mistakes (attempt_id, error_tag, tagged_at) VALUES (999, 'CONCEPT_GAP', 'x')").run()).toThrow(/FOREIGN KEY/);
    const hash = "a".repeat(64);
    const flag = db.prepare("INSERT INTO item_flags (item_id, item_status, item_hash, flag, mode, at) VALUES (?, ?, ?, ?, ?, ?)");
    expect(() => flag.run("IT-10001", "DRAFT_FOR_REVIEW", hash, "KEY_CHECK", "preview", "x")).toThrow(/CHECK constraint/);
    expect(() => flag.run("IT-10001", "DRAFT_FOR_REVIEW", "short", "KEY_CHECK", "pilot_review", "x")).toThrow(/CHECK constraint/);
    expect(() => flag.run("IT-10001", "DRAFT_FOR_REVIEW", hash, "KEY_CHECK", "pilot_review", "x")).not.toThrow();
    const attempt = db.prepare(
      `INSERT INTO attempts (item_id, microtopic_id, activity, counts_toward_mastery, mode, item_status, item_hash, difficulty,
         chosen, chosen_original, correct, seconds, confidence, options_served, grade, study_date, at, recognised_after_reveal)
       VALUES ('IT-10001', 'S2.A.1.04', 'topic_practice', 1, 'pilot_review', 'DRAFT_FOR_REVIEW', ?, 'D2', 0, 0, 0, 5, 'sure', 5, 0, '2026-12-05', 'x', ?)`,
    );
    expect(() => attempt.run(hash, 2)).toThrow(/CHECK constraint/);
    attempt.run(hash, 0);
    expect(db.prepare("SELECT card_before, recognised_after_reveal FROM attempts").get()).toEqual({ card_before: null, recognised_after_reveal: 0 });
  });

  it("ignores files that are not numbered migrations", () => {
    const dir = mkdtempSync(join(tmpdir(), "sbi-dm-mig-"));
    mkdirSync(join(dir, "sub"));
    writeFileSync(join(dir, "README.md"), "notes");
    writeFileSync(join(dir, "001_only.sql"), "CREATE TABLE only_one (x INTEGER) STRICT;");
    expect(migrate(openDatabase(":memory:"), dir)).toEqual(["001_only.sql"]);
  });
});
