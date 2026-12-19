import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

/**
 * Local development store. No paid service and no external credentials needed.
 * Before deploying to a serverless host, swap this module for a free-tier
 * managed database — the serverless filesystem is not persistent.
 */
let _db: Database.Database | undefined;

function init(database: Database.Database) {
  database.pragma("journal_mode = WAL");
  database.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      reference_number TEXT PRIMARY KEY,
      session_id TEXT,
      payment_id TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      address_line1 TEXT NOT NULL,
      address_line2 TEXT,
      city TEXT NOT NULL,
      province TEXT NOT NULL,
      postal_code TEXT NOT NULL,
      country TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      amount_centavos INTEGER NOT NULL,
      currency TEXT NOT NULL,
      created_at TEXT NOT NULL,
      paid_at TEXT
    );
    CREATE TABLE IF NOT EXISTS processed_events (
      event_id TEXT PRIMARY KEY,
      event_type TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);
}

export function getDb(): Database.Database {
  if (_db) return _db;
  const globalForDb = globalThis as unknown as { opsDb?: Database.Database };
  if (globalForDb.opsDb) {
    _db = globalForDb.opsDb;
    return _db;
  }
  const file = process.env.DATABASE_PATH ?? path.join(process.cwd(), ".data", "store.db");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const database = new Database(file);
  init(database);
  _db = database;
  if (process.env.NODE_ENV !== "production") globalForDb.opsDb = database;
  return database;
}
