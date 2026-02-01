# @nes/database

Shared Postgres pool and raw SQL migrations for [Node Engineering Suite](../../README.md).

## Overview

- **Pool** – Singleton `pg.Pool` configured from env (`PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE`, optional `PGSSLMODE`).
- **Migrations** – SQL files in `migrations/` applied in order; applied names stored in `_migrations` table.

## API

```ts
import { getPool, closePool } from "@nes/database";

const pool = getPool();
const res = await pool.query("SELECT 1");
// ...
await closePool();
```

| Export | Description |
|--------|-------------|
| `getPool()` | Returns shared `Pool`; creates it on first call using env. |
| `closePool()` | Ends the pool and clears the singleton. |

## Environment

| Variable | Default | Description |
|----------|---------|-------------|
| `PGHOST` | `localhost` | Postgres host |
| `PGPORT` | `5432` | Postgres port |
| `PGUSER` | `postgres` | User |
| `PGPASSWORD` | `postgres` | Password |
| `PGDATABASE` | `node_engineering_suite` | Database name |
| `PGSSLMODE` | — | Set to `require` to enable SSL (rejectUnauthorized: false) |

## Migrations

From repo root (with Postgres up):

```bash
pnpm --filter @nes/database migrate
```

- Reads `packages/database/migrations/*.sql` in filename order.
- Creates `_migrations` table if missing.
- Runs each `.sql` file that is not yet in `_migrations`, then records it.
- Required for analytics worker (creates `AnalyticsEvent` table).

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm build` | Compile TypeScript to `dist/` |
| `pnpm migrate` | Build then run migration runner (`dist/migrate.js`) |
| `pnpm clean` | Remove `dist/` |

## Dependencies

- `pg` – Postgres client
