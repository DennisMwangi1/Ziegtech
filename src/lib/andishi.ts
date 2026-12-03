import { site } from "@/config/site";

/**
 * Andishi Site API-quote requests.
 * POST /store/quotes (Andishi Studio → Developers → Docs → Quote requests).
 * Requests arrive in Andishi Studio → Store → Quotes, where the team prices and issues them.
 */

export type QuoteForm = {
  name: string;
  phone: string;
  email: string;
  location: string;
  service: string;
  propertyType: string;
  details: string;
  contactPreference: string;
  packages: string[];
};

export type QuoteResult =
  | { ok: true; reference: string; quoteId?: string; quoteToken?: string }
  | {
      ok: false;
      status: number;
      code: string;
      fields: string[];
      retryAfter?: number;
    };

/** Andishi field paths → our form field names, for marking invalid inputs */
const FIELD_MAP: Record<string, keyof QuoteForm> = {
  contact_name: "name",
  phone: "phone",
  email: "email",
  "answers.location": "location",
  requirements: "details",
};

const clip = (v: string | undefined, n: number) =>
  String(v ?? "")
    .trim()
    .slice(0, n);

export function buildQuotePayload(d: QuoteForm) {
  const answers: Record<string, string> = {
    service: clip(d.service, 500),
    property_type: clip(d.propertyType, 500),
    location: clip(d.location, 500),
    preferred_contact: clip(d.contactPreference, 500),
    packages: clip(d.packages.join(", "), 500),
    source: "Website quote form",
  };
  for (const k of Object.keys(answers)) if (!answers[k]) delete answers[k];

  const requirements = [
    d.service && `Service: ${d.service}`,
    d.propertyType && `Property: ${d.propertyType}`,
    d.location && `Location: ${d.location}`,
    d.packages.length > 0 && `Packages: ${d.packages.join(", ")}`,
    d.details && `\n${d.details}`,
  ]
    .filter(Boolean)
    .join("\n");

  return {
    publishable_key: site.andishi.publishableKey,
    contact_name: clip(d.name, 200),
    phone: clip(d.phone, 40),
    ...(d.email ? { email: clip(d.email, 200) } : {}),
    requirements: clip(requirements, 4000),
    answers,
  };
}

export async function requestQuote(d: QuoteForm): Promise<QuoteResult> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(
      `${site.andishi.api.replace(/\/$/, "")}/store/quotes`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildQuotePayload(d)),
        signal: ctrl.signal,
      },
    );
    const body = await res.json().catch(() => ({}));
    if (res.ok) {
      const q = body.quote ?? {};
      const reference =
        q.number ||
        q.reference ||
        (q.id ? String(q.id).slice(0, 8).toUpperCase() : "");
      try {
        localStorage.setItem(
          "ziegtech.lastQuote",
          JSON.stringify({ id: q.id, token: body.quote_token, at: Date.now() }),
        );
      } catch {
        /* storage unavailable */
      }
      return {
        ok: true,
        reference,
        quoteId: q.id,
        quoteToken: body.quote_token,
      };
    }
    const fields: string[] = Array.isArray(body.fields)
      ? body.fields
          .map((f: { field: string }) => FIELD_MAP[f.field])
          .filter(Boolean)
      : [];
    return {
      ok: false,
      status: res.status,
      code: body.code ?? "",
      fields,
      retryAfter: Number(res.headers.get("Retry-After")) || undefined,
    };
  } finally {
    clearTimeout(timer);
  }
}
