import { Pool } from "pg";
import { attachDatabasePool } from "@vercel/functions";
let pool: Pool | undefined;
export function getPool(): Pool {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Database is not configured");
  if (!pool) {
    pool = new Pool({
      connectionString: url,
      max: 3,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 10000,
      statement_timeout: 10000,
    });
    if (process.env.VERCEL) attachDatabasePool(pool);
  }
  return pool;
}
export function submissionsEnabled() {
  return (
    process.env.REGISTRATION_ENABLED === "true" &&
    Boolean(process.env.DATABASE_URL) &&
    Boolean(
      process.env.FORM_RATE_LIMIT_SECRET &&
      process.env.FORM_RATE_LIMIT_SECRET.length >= 32,
    )
  );
}
