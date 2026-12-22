import { readFile } from "node:fs/promises";
import pg from "pg";
const url = process.env.DATABASE_URL_UNPOOLED;
if (!url)
  throw new Error(
    "Set DATABASE_URL_UNPOOLED to the direct migration connection.",
  );
if (new URL(url).hostname.includes("-pooler"))
  throw new Error("Use a direct database connection for migrations.");
const client = new pg.Client({ connectionString: url });
try {
  await client.connect();
  await client.query("BEGIN");
  await client.query("SELECT pg_advisory_xact_lock(62189411)");
  await client.query(
    "CREATE TABLE IF NOT EXISTS schema_migrations (version text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())",
  );
  const result = await client.query(
    "SELECT version FROM schema_migrations WHERE version = $1",
    ["001_initial"],
  );
  if (result.rowCount === 0) {
    const sql = await readFile(
      new URL("../db/001_initial.sql", import.meta.url),
      "utf8",
    );
    await client.query(sql);
    await client.query("INSERT INTO schema_migrations(version) VALUES($1)", [
      "001_initial",
    ]);
  }
  await client.query("COMMIT");
  console.log("Migration 001_initial is applied.");
} catch (error) {
  await client.query("ROLLBACK").catch(() => {});
  throw error;
} finally {
  await client.end();
}
