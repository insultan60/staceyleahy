/**
 * POST /api/lead — turns a website form into a lead in Stacey's IDX Broker
 * account (her MLS CRM), with the enquiry attached as a lead note. IDX then
 * emails Stacey about the new lead as usual.
 *
 * Deliberately narrow: it can only CREATE a lead and ADD a note. It never
 * returns lead data, and it never reads, changes or deletes anything, so the
 * IDX key behind it cannot be used to pull or wipe her leads.
 *
 * Env (Vercel → Project → Settings → Environment Variables):
 *   IDX_BROKER_ACCESS_KEY   Stacey's IDX Broker API key
 *   ALLOWED_ORIGINS         comma list, e.g. https://staceyleahyhomes.com,https://www.staceyleahyhomes.com,https://insultan60.github.io
 */
const API = "https://api.idxbroker.com";

const allowed = () =>
  (process.env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);

function cors(origin) {
  const ok = origin && allowed().includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin : "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept",
    Vary: "Origin",
  };
}

const json = (status, body, origin) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...cors(origin) } });

const clean = (v, max = 2000) => String(v ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);

function form(body) {
  const out = new URLSearchParams();
  for (const [k, v] of Object.entries(body)) if (v) out.set(k, v);
  return out.toString();
}

async function idx(method, path, body) {
  return fetch(`${API}/${path}`, {
    method,
    headers: {
      accesskey: process.env.IDX_BROKER_ACCESS_KEY,
      outputtype: "json",
      ...(body && { "Content-Type": "application/x-www-form-urlencoded" }),
    },
    body: body && form(body),
  });
}

/** Creates the lead, or finds the existing one for a returning email (IDX answers 409). */
async function leadId({ firstName, lastName, email, phone }) {
  const created = await idx("PUT", "leads/lead", { firstName, lastName, email, phone });
  if (created.ok) {
    const j = await created.json().catch(() => ({}));
    if (j.newID != null) return String(j.newID);
  }
  const found = await idx("GET", `leads/lead?email=${encodeURIComponent(email)}`);
  if (!found.ok || found.status === 204) return null;
  const j = await found.json().catch(() => ({}));
  const match = (j.data || []).find((l) => String(l.email).toLowerCase() === email.toLowerCase());
  return match ? String(match.id) : null;
}

export function OPTIONS(request) {
  return new Response(null, { status: 204, headers: cors(request.headers.get("origin")) });
}

export async function POST(request) {
  const origin = request.headers.get("origin");
  if (!allowed().includes(origin)) return json(403, { ok: false }, origin);
  if (!process.env.IDX_BROKER_ACCESS_KEY) return json(500, { ok: false, error: "not_configured" }, origin);

  let data;
  try {
    data = await request.json();
  } catch {
    return json(400, { ok: false }, origin);
  }
  // Honeypot: real visitors never fill the hidden "website" field.
  if (data.website) return json(200, { ok: true }, origin);

  const email = clean(data.email, 200).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json(400, { ok: false, error: "email" }, origin);

  const full = clean(data.name || [data.firstName, data.lastName].filter(Boolean).join(" "), 120);
  const [firstName, ...rest] = full ? full.split(/\s+/) : [email.split("@")[0]];
  const lastName = rest.join(" ") || "-";
  const phone = clean(data.phone, 40).replace(/[^0-9+()\-. ]/g, "");

  const id = await leadId({ firstName, lastName, email, phone });
  if (!id) return json(502, { ok: false }, origin);

  const skip = new Set(["name", "firstName", "lastName", "email", "phone", "website", "subject"]);
  const lines = Object.entries(data)
    .filter(([k, v]) => !skip.has(k) && v !== "" && v != null && typeof v !== "object")
    .map(([k, v]) => `${k}: ${clean(v, 1500)}`);
  const note = [`Website: ${clean(data.subject, 120) || "Enquiry"}`, ...lines].join("\n");
  await idx("PUT", `leads/note/${encodeURIComponent(id)}`, { note }).catch(() => null);

  return json(200, { ok: true }, origin);
}
