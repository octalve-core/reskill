import pg from "pg";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
const url = process.env.DATABASE_URL_UNPOOLED;
if (!url)
  throw new Error("Set DATABASE_URL_UNPOOLED in a private .env.local file.");
const [command, kind = "registrations", idOrStatus, status] =
  process.argv.slice(2);
const table =
  kind === "registrations"
    ? "registrations"
    : kind === "partnerships"
      ? "partnership_enquiries"
      : null;
const allowed = ["received", "reviewed", "contacted", "closed"];
if (
  !table ||
  !["summary", "export", "status", "prune-limits"].includes(command ?? "")
) {
  console.log(
    "Usage: pnpm registrations summary|export registrations|partnerships [status]\n       pnpm registrations status registrations|partnerships <uuid> <status>\n       pnpm registrations prune-limits",
  );
  process.exit(1);
}
const client = new pg.Client({ connectionString: url });
const csvCell = (value) => {
  let s = value instanceof Date ? value.toISOString() : String(value ?? "");
  if (/^[\s]*[=+@-]/.test(s) || /^[\t\r\n]/.test(s)) s = "'" + s;
  return '"' + s.replaceAll('"', '""') + '"';
};
try {
  await client.connect();
  if (command === "summary") {
    const grouping =
      kind === "registrations" ? "programme, status" : "area, status";
    const result = await client.query(
      `SELECT ${grouping}, count(*)::int AS total FROM ${table} GROUP BY ${grouping} ORDER BY ${grouping}`,
    );
    console.table(result.rows);
  } else if (command === "status") {
    if (
      !idOrStatus ||
      !status ||
      !allowed.includes(status) ||
      !/^\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b$/i.test(
        idOrStatus,
      )
    )
      throw new Error("Provide a valid record UUID and status.");
    const result = await client.query(
      `UPDATE ${table} SET status=$1,updated_at=now() WHERE id=$2`,
      [status, idOrStatus],
    );
    console.log(
      result.rowCount === 1 ? "Status updated." : "No matching record.",
    );
  } else if (command === "prune-limits") {
    const window = Math.floor(Date.now() / 900000) - 96;
    const result = await client.query(
      "DELETE FROM submission_limits WHERE window_id < $1",
      [window],
    );
    console.log(`Removed ${result.rowCount} expired rate-limit records.`);
  } else {
    if (idOrStatus && !allowed.includes(idOrStatus))
      throw new Error("Invalid status filter.");
    const cols =
      kind === "registrations"
        ? "id,full_name,email,phone,state,programme,beneficiary_type,status,created_at"
        : "id,full_name,email,phone,organisation,area,message,status,created_at";
    const result = await client.query(
      `SELECT ${cols} FROM ${table} WHERE ($1::text IS NULL OR status=$1) ORDER BY created_at DESC`,
      [idOrStatus ?? null],
    );
    const keys = cols.split(",");
    const file = path.join(
      "exports",
      `${kind}-${new Date().toISOString().replaceAll(":", "-")}.csv`,
    );
    await mkdir("exports", { recursive: true, mode: 0o700 });
    await writeFile(
      file,
      [
        keys.join(","),
        ...result.rows.map((r) => keys.map((k) => csvCell(r[k])).join(",")),
      ].join("\r\n"),
      { mode: 0o600, flag: "wx" },
    );
    console.log(
      `Exported ${result.rowCount} records to ${file}. Keep this file private.`,
    );
  }
} finally {
  await client.end();
}
