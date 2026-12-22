import { createHmac, randomUUID } from "node:crypto";
import { getPool, submissionsEnabled } from "./db";
import { validateSubmission, type Submission } from "./validation";
import { siteOrigin } from "./site";
import { NextResponse } from "next/server";
const MAX_SIZE = 12_000;
function response(message: string, status: number) {
  return NextResponse.json(
    { message },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}
async function readJson(request: Request): Promise<unknown> {
  if (!request.body) throw new Error("Empty");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.length;
      if (length > MAX_SIZE) {
        await reader.cancel();
        throw new Error("Too large");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}
export async function handleSubmission(
  request: Request,
  kind: Submission["kind"],
) {
  const origin = request.headers.get("origin");
  const requestUrl = new URL(request.url);
  const allowed = new Set([requestUrl.origin, siteOrigin()]);
  // Next may canonicalise the internal request URL to localhost; the browser's Host is
  // authoritative for same-origin checks on the actual deployment. Never trust a supplied Origin alone.
  const host = request.headers.get("host");
  if (host && /^[a-zA-Z0-9.:[\]-]+$/.test(host)) {
    try {
      allowed.add(
        new URL(
          `${process.env.VERCEL ? "https:" : requestUrl.protocol}//${host}`,
        ).origin,
      );
    } catch {
      /* Invalid host */
    }
  }
  if (!origin || !allowed.has(origin))
    return response("Invalid request origin.", 403);
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return response("Unsupported submission format.", 415);
  if (Number(request.headers.get("content-length")) > MAX_SIZE)
    return response("Submission is too large.", 413);
  if (!submissionsEnabled())
    return response(
      "Online submissions are not available yet. Please contact the team.",
      503,
    );
  let raw: unknown;
  try {
    raw = await readJson(request);
  } catch {
    return response("Invalid or oversized submission.", 400);
  }
  const result = validateSubmission(raw, kind);
  if (!result.ok) return response(result.error, 400);
  const input = result.data;
  const secret = process.env.FORM_RATE_LIMIT_SECRET!;
  const clientAddress = process.env.VERCEL
    ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown"
    : "local";
  const key = createHmac("sha256", secret).update(clientAddress).digest("hex");
  const window = Math.floor(Date.now() / 900000);
  try {
    const pool = getPool();
    const limited = await pool.query<{ count: number }>(
      `INSERT INTO submission_limits (client_key, window_id, count)
    VALUES ($1,$2,1) ON CONFLICT (client_key,window_id) DO UPDATE SET count=submission_limits.count+1 RETURNING count`,
      [key, window],
    );
    if ((limited.rows[0]?.count ?? 99) > 15)
      return response(
        "Too many attempts. Please wait 15 minutes and try again.",
        429,
      );
    if (input.kind === "registration") {
      await pool.query(
        `INSERT INTO registrations (id, full_name, email, phone, state, programme, beneficiary_type, consent_at, notice_version)
    VALUES ($1,$2,$3,$4,$5,$6,$7,NOW(),'2026-12-22') ON CONFLICT (email,programme) DO NOTHING`,
        [
          randomUUID(),
          input.name,
          input.email,
          input.phone,
          input.state,
          input.programme,
          input.beneficiaryType,
        ],
      );
    } else {
      const fingerprint = createHmac("sha256", secret)
        .update(
          JSON.stringify([
            input.email,
            input.organisation,
            input.area,
            input.message,
          ]),
        )
        .digest("hex");
      await pool.query(
        `INSERT INTO partnership_enquiries (id, full_name, email, phone, organisation, area, message, fingerprint, consent_at, notice_version)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,NOW(),'2026-12-22') ON CONFLICT (fingerprint) DO NOTHING`,
        [
          randomUUID(),
          input.name,
          input.email,
          input.phone,
          input.organisation,
          input.area,
          input.message,
          fingerprint,
        ],
      );
    }
    // Identical successful response for duplicate submissions prevents email enumeration.
    return response(
      kind === "registration"
        ? "Your interest has been recorded. The team can contact you when programme details are confirmed."
        : "Your partnership enquiry has been received. Thank you for your interest.",
      200,
    );
  } catch {
    console.error("Reskill submission failed", kind); // Do not log personal information or SQL parameters.
    return response(
      "We could not save your submission. Please try again later or contact the team.",
      503,
    );
  }
}
