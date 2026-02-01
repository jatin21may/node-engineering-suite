import { Pool, PoolConfig } from "pg";

let sharedPool: Pool | null = null;

export function getPool(): Pool {
  if (sharedPool) return sharedPool;

  const {
    PGHOST = "localhost",
    PGPORT = "5432",
    PGUSER = "postgres",
    PGPASSWORD = "postgres",
    PGDATABASE = "node_engineering_suite",
    PGSSLMODE
  } = process.env;

  const config: PoolConfig = {
    host: PGHOST,
    port: parseInt(PGPORT, 10),
    user: PGUSER,
    password: PGPASSWORD,
    database: PGDATABASE,
    max: 20,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
    ssl: PGSSLMODE === "require" ? { rejectUnauthorized: false } : undefined
  };

  sharedPool = new Pool(config);
  return sharedPool;
}

export async function closePool(): Promise<void> {
  if (sharedPool) {
    await sharedPool.end();
    sharedPool = null;
  }
}

