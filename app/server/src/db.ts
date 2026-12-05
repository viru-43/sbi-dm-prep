import { mkdirSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";

export const defaultMigrationsDir = fileURLToPath(new URL("../migrations/", import.meta.url));

const MIGRATION_FILE = /^(\d{3})_[a-z0-9_]+\.sql$/;

/** Opens (and creates, with its folder) the SQLite database. ":memory:" opens a private in-memory one. */
export function openDatabase(path: string): DatabaseSync {
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec("PRAGMA foreign_keys = ON");
  if (path !== ":memory:") db.exec("PRAGMA journal_mode = WAL");
  return db;
}

/** Runs `fn` in a transaction: committed if it returns, rolled back if it throws. */
export function transaction<T>(db: DatabaseSync, fn: () => T): T {
  db.exec("BEGIN");
  try {
    const result = fn();
    db.exec("COMMIT");
    return result;
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

/**
 * Applies every numbered .sql file in `dir` not yet recorded in schema_migrations, in order,
 * each in its own transaction. Returns the names of the files applied.
 */
export function migrate(db: DatabaseSync, dir: string = defaultMigrationsDir): string[] {
  db.exec(`CREATE TABLE IF NOT EXISTS schema_migrations (
    version INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    applied_at TEXT NOT NULL
  ) STRICT`);
  const applied = new Set(
    (db.prepare("SELECT version FROM schema_migrations").all() as { version: number }[]).map((r) => r.version),
  );
  const files = readdirSync(dir).filter((f) => MIGRATION_FILE.test(f)).sort();
  const versions = new Set<number>();
  const ran: string[] = [];
  for (const file of files) {
    const version = Number(MIGRATION_FILE.exec(file)![1]);
    if (versions.has(version)) throw new Error(`two migrations share version ${version}`);
    versions.add(version);
    if (applied.has(version)) continue;
    const sql = readFileSync(join(dir, file), "utf8");
    try {
      transaction(db, () => {
        db.exec(sql);
        db.prepare("INSERT INTO schema_migrations (version, name, applied_at) VALUES (?, ?, ?)").run(
          version,
          file,
          new Date().toISOString(),
        );
      });
    } catch (error) {
      throw new Error(`migration ${file} failed: ${error instanceof Error ? error.message : String(error)}`);
    }
    ran.push(file);
  }
  return ran;
}
