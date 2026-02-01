import fs from "fs";
import path from "path";
import type { Pool } from "pg";
import { getPool } from "./pool";

const MIGRATIONS_DIR = path.join(__dirname, "..", "migrations");
const TABLE = "_migrations";

async function ensureMigrationsTable(pool: Pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS "${TABLE}" (
      name TEXT PRIMARY KEY,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
}

async function appliedNames(pool: Pool): Promise<Set<string>> {
  const res = await pool.query<{ name: string }>(`SELECT name FROM "${TABLE}"`);
  return new Set(res.rows.map((r) => r.name));
}

async function run() {
  const pool = getPool();
  await ensureMigrationsTable(pool);
  const applied = await appliedNames(pool);

  const files = fs.readdirSync(MIGRATIONS_DIR).filter((f) => f.endsWith(".sql")).sort();
  for (const file of files) {
    const name = file;
    if (applied.has(name)) continue;
    const filePath = path.join(MIGRATIONS_DIR, file);
    const sql = fs.readFileSync(filePath, "utf8");
    await pool.query("BEGIN");
    try {
      await pool.query(sql);
      await pool.query(`INSERT INTO "${TABLE}" (name) VALUES ($1)`, [name]);
      await pool.query("COMMIT");
      console.log(`Applied migration: ${name}`);
    } catch (err) {
      await pool.query("ROLLBACK");
      console.error(`Migration ${name} failed:`, err);
      process.exit(1);
    }
  }
  await pool.end();
  console.log("Migrations complete.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
