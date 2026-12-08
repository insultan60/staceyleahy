import { agent } from "@/content/site";

const ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT ?? "";

/**
 * Send a website lead. POSTs JSON to NEXT_PUBLIC_LEAD_ENDPOINT, the lead-api function
 * (lead-api/api/lead.mjs), which creates the lead in Stacey's IDX Broker account (her MLS CRM)
 * with the enquiry as a note. Every form on the site goes through here.
 * Until that is set, opens the visitor's email app with the details addressed to Stacey,
 * so no enquiry is ever silently lost.
 */
export async function sendLead(subject: string, data: Record<string, unknown>) {
  const page = typeof window !== "undefined" ? window.location.pathname : "";
  if (ENDPOINT) {
    const r = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...data, subject, page }),
    });
    if (!r.ok) throw new Error(String(r.status));
    return;
  }
  const body = Object.entries(data)
    .filter(([, v]) => v !== "" && v != null)
    .map(([k, v]) => `${k[0].toUpperCase()}${k.slice(1)}: ${v}`)
    .join("\n");
  window.location.href = `mailto:${agent.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const formData = (form: HTMLFormElement) =>
  Object.fromEntries(new FormData(form)) as Record<string, string>;
