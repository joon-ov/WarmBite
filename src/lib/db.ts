import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

/**
 * Managed Postgres store. Safe for serverless: Neon's HTTP driver holds no
 * local file and no long-lived socket, so orders survive deployments and are
 * shared across every function instance.
 *
 * Initialization is lazy so `next build` never needs a database connection.
 */
let _sql: NeonQueryFunction<false, false> | undefined;
let _schemaReady: Promise<void> | undefined;

function createSql(): NeonQueryFunction<false, false> {
  if (_sql) return _sql;
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("Missing DATABASE_URL");
  _sql = neon(connectionString);
  return _sql;
}

async function ensureSchema(): Promise<void> {
  if (_schemaReady) return _schemaReady;

  const sql = createSql();
  _schemaReady = (async () => {
    await sql`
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
      )
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS orders_created_at_idx
      ON orders (created_at DESC)
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS processed_events (
        event_id TEXT PRIMARY KEY,
        event_type TEXT NOT NULL,
        created_at TEXT NOT NULL
      )
    `;
  })().catch((error) => {
    _schemaReady = undefined;
    throw error;
  });

  return _schemaReady;
}

export async function getSql() {
  await ensureSchema();
  return createSql();
}
