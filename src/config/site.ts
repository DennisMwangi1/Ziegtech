/**
 * Ziegtech site settings-edit these values, nothing else needs to change.
 * Anything left as an empty string ('') or empty list ([]) is hidden on the site.
 */
export type Testimonial = { quote: string; name: string; town?: string };

export const site = {
  name: "Ziegtech Automations",
  legalName: "Ziegtech Automations Co. Ltd.",
  tagline: "Built right. Documented. Guaranteed.",

  // WhatsApp number in international format, digits only (no +, no spaces).
  whatsapp: "254798792116",
  // Phone number for calls
  phone: "+254 727 367 723",
  // Email shown in the footer, with an optional label
  email: "derrickkelvin177@gmail.com",
  emailLabel: "Technical lead",

  // Office
  address:
    "Agriculture House, 4th Floor, Harambee Avenue (opposite Electricity House), Nairobi",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Agriculture+House+Harambee+Avenue+Nairobi",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Agriculture+House,+Harambee+Avenue,+Nairobi&output=embed",

  serviceArea: "Kenya", // used in sentences like "across Kenya"
  // Counties we work in. Nairobi is shown as HQ.
  serviceAreas: ["Nairobi", "Kiambu", "Machakos", "Nakuru", "Kisumu", "Busia"],
  hq: "Nairobi",

  // How fast you reply to quote requests, e.g. '24 hours'. Leave '' to hide the promise.
  responseTime: "",

  // Licences, e.g. ['EPRA Class T2-No. 1234', 'NCA Category 5']. Hidden when empty.
  licences: [] as string[],

  // Savings estimator: share of the monthly bill solar typically offsets. Confirm with the team.
  savingsPercent: 60,

  // Client reviews. Only real ones, with permission. The section stays hidden while empty.
  testimonials: [] as Testimonial[],

  // Andishi connection (Andishi Studio → Developers). The publishable key is meant to be
  // public: it only works from the domains listed under Developers → Allowed domains.
  andishi: {
    api: "https://api.andishi.site/site/v1",
    publishableKey: "pk_live_dcb2f1a2e273a99623ef5b542582cfd7",
    studioOrigin: "https://andishi.site",
    // Collection slugs (Andishi Studio → Content → Collections). See README for the fields.
    collections: {
      services: "services",
      projects: "projects",
      packages: "packages",
      faqs: "faqs",
    },
  },

  // Footer credits
  credit: { name: "Nexus Labs Studio", url: "https://www.nexuslabsstudio.com" },
  managedBy: { name: "Andishi", url: "https://andishi.site" },

  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    tiktok: "",
  } as Record<string, string>,
};

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/catalogue", label: "Catalogue" },
  { to: "/projects", label: "Projects" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

/** 254798792116 → 0798 792 116 */
export function prettyWhatsapp(n = site.whatsapp) {
  const d = n.replace(/\D/g, "");
  return d.startsWith("254")
    ? `0${d.slice(3, 6)} ${d.slice(6, 9)} ${d.slice(9)}`
    : d;
}

export function whatsappUrl(text?: string) {
  const num = site.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${num}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export function joinList(items: string[]) {
  return items.length > 1
    ? `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`
    : items.join("");
}
