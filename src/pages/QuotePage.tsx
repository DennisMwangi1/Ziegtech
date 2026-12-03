import { useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "react-router";
import { cn } from "@/lib/utils";
import { useBasket } from "@/lib/basket";
import { requestQuote, type QuoteForm } from "@/lib/andishi";
import { joinList, site, whatsappUrl } from "@/config/site";
import { contactPreferences, propertyTypes, quoteSteps } from "@/content";
import { usePackages, useServices } from "@/lib/collections";
import { Seo } from "@/components/Seo";
import { WhatsAppIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Band,
  Container,
  PageHero,
  SplitHead,
} from "@/components/sections/shared";
import { T } from "@/components/editable";
import { Stagger, StaggerItem } from "@/components/motion";

type Status =
  | { kind: "idle" }
  | { kind: "ok" | "err" | "warn"; body: ReactNode };

const fieldClass =
  "h-12 rounded-xl border-field bg-white px-3.5 text-[15px] md:text-[15px]";

function waText(d: QuoteForm, ref?: string) {
  return [
    `Hi Ziegtech, I'd like a quote${ref ? ` (ref ${ref})` : ""}.`,
    d.name && `Name: ${d.name}`,
    d.location && `Location: ${d.location}`,
    d.service && `Service: ${d.service}`,
    d.propertyType && `Property: ${d.propertyType}`,
    d.packages.length > 0 && `Packages: ${d.packages.join(", ")}`,
    d.details && `Details: ${d.details}`,
  ]
    .filter(Boolean)
    .join("\n");
}

function WaLink({
  d,
  reference,
  children = "Continue on WhatsApp →",
}: {
  d: QuoteForm;
  reference?: string;
  children?: ReactNode;
}) {
  return (
    <a
      href={whatsappUrl(waText(d, reference))}
      target="_blank"
      rel="noopener"
      className="font-bold underline"
    >
      {children}
    </a>
  );
}

function Steps() {
  return (
    <section className="pt-16 md:pt-24">
      <Container>
        <SplitHead
          section="how_it_works"
          eyebrow="How quoting works"
          lead="A quote built"
          muted="for your site."
          note="No two sites are the same, so we don't publish fixed prices. Here is what happens after you ask."
        />
        <Stagger as="ol" gap={0.12} className="mt-10 grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {quoteSteps.map((s, i) => (
            <StaggerItem
              as="li"
              key={s.title}
              className="flex flex-col gap-2.5 rounded-[22px] bg-tile p-[26px] sm:min-h-[220px]"
            >
              <span className="mb-auto self-start rounded-full bg-white px-2.5 py-1 text-[13px] font-semibold text-sky-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
              <T
                as="strong"
                shared
                section={`step_${i + 1}`}
                field="title"
                fallback={s.title}
                className="font-heading text-xl font-medium tracking-[-0.02em]"
              />
              <T
                as="span"
                shared
                section={`step_${i + 1}`}
                field="body"
                fallback={s.body}
                className="text-sm leading-relaxed text-ink-2"
              />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

function QuoteFormSection() {
  const [params] = useSearchParams();
  const { basket, clear } = useBasket();
  const services = useServices();
  const packages = usePackages();

  // Preselect from ?service=… or the first package in the basket (first render only)
  const [initialService] = useState(() => {
    const wanted = params.get("service");
    if (wanted && wanted.length <= 100) return wanted;
    const fromBasket = packages.find((p) => basket.includes(p.name));
    return fromBasket?.service || "Solar installation";
  });

  const empty = {
    name: "",
    phone: "",
    email: "",
    location: "",
    service: initialService,
    propertyType: propertyTypes[0],
    details: "",
    contactPreference: contactPreferences[0],
  };
  const [form, setForm] = useState(empty);
  // Services from Andishi, plus the chosen one if a link named a service not in the list
  const names = services.map((s) => s.name);
  const serviceOptions =
    form.service &&
    form.service !== "Not sure yet" &&
    !names.includes(form.service)
      ? [form.service, ...names]
      : names;
  const [invalid, setInvalid] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [sending, setSending] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const data: QuoteForm = { ...form, packages: basket };
  const set = (k: keyof typeof form) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setInvalid((x) => x.filter((n) => n !== k));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (honeypot) return;
    const d = {
      ...form,
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      location: form.location.trim(),
      details: form.details.trim(),
    };
    const bad: string[] = [];
    if (!d.name) bad.push("name");
    if (d.phone.replace(/\D/g, "").length < 9) bad.push("phone");
    if (!d.location) bad.push("location");
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))
      bad.push("email");
    if (bad.length) {
      setInvalid(bad);
      document.getElementById(`q-${bad[0]}`)?.focus();
      setStatus({ kind: "err", body: `Please check: ${bad.join(", ")}.` });
      return;
    }

    const payload: QuoteForm = { ...d, packages: basket };
    setSending(true);
    setStatus({ kind: "idle" });
    try {
      const r = await requestQuote(payload);
      if (r.ok) {
        setStatus({
          kind: "ok",
          body: (
            <>
              Thank you, {d.name.split(" ")[0]}. Your quote request
              {r.reference && (
                <>
                  {" "}
                  <b>{r.reference}</b>
                </>
              )}{" "}
              has been received. Our team will contact you by{" "}
              {d.contactPreference.toLowerCase()} with a quote for your site.
              <br />
              Want to send photos of your site?{" "}
              <WaLink d={payload} reference={r.reference} />
            </>
          ),
        });
        setForm({ ...empty, service: d.service });
        clear();
        return;
      }
      if (r.status === 400 && r.fields.length) {
        setInvalid(r.fields);
        document.getElementById(`q-${r.fields[0]}`)?.focus();
        setStatus({
          kind: "err",
          body: `Please check: ${r.fields.join(", ")}.`,
        });
        return;
      }
      if (r.status === 429 || r.code === "rate_limited") {
        setStatus({
          kind: "err",
          body: (
            <>
              Too many requests in a short time. Please try again in{" "}
              {r.retryAfter ?? 60} seconds, or use{" "}
              <WaLink d={payload}>WhatsApp</WaLink>.
            </>
          ),
        });
        return;
      }
      console.warn("Andishi quote request failed", r.status, r.code);
      setStatus({
        kind: "warn",
        body: (
          <>
            We couldn&apos;t send your request right now. Please send it on
            WhatsApp instead, your details are already filled in.{" "}
            <WaLink d={payload} />
          </>
        ),
      });
    } catch {
      setStatus({
        kind: "warn",
        body: (
          <>
            You seem to be offline, or we couldn&apos;t reach our quote system.
            Please send your request on WhatsApp instead, your details are
            already filled in. <WaLink d={payload} />
          </>
        ),
      });
    } finally {
      setSending(false);
    }
  }

  const field = (
    id: keyof typeof form,
    label: ReactNode,
    input: ReactNode,
    full = false,
  ) => (
    <div className={cn("flex flex-col gap-1.5", full && "col-span-full")}>
      <Label htmlFor={`q-${id}`} className="text-[13px] font-normal text-ink-2">
        {label}
      </Label>
      {input}
    </div>
  );
  const inputProps = (k: "name" | "phone" | "email" | "location") => ({
    id: `q-${k}`,
    name: k,
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      set(k)(e.target.value),
    "aria-invalid": invalid.includes(k) || undefined,
    className: fieldClass,
  });

  return (
    <Band id="quote" className="py-16 md:py-20">
      <Container className="flex flex-wrap items-center gap-12">
        <div className="flex-[1_1_380px]">
          <h2 className="font-heading text-[clamp(32px,3.8vw,50px)] leading-[1.08] font-medium">
            <T
              section="form"
              field="title"
              fallback="Switch on with Ziegtech."
            />{" "}
            <span className="text-sky-soft">
              <T
                section="form"
                field="title_muted"
                fallback={`Tell us about your site and we'll send you a quote${site.responseTime ? ` within ${site.responseTime}` : ""}.`}
              />
            </span>
          </h2>
          {site.serviceAreas.length > 0 && (
            <p className="mt-5 text-[15px] text-sky-pale">
              We work in{" "}
              <span className="font-semibold text-white">
                {joinList(site.serviceAreas)}
              </span>
              .
            </p>
          )}
          <p className="mt-5 text-[15px] text-sky-pale">
            Quote basket:{" "}
            <b className="text-white">
              {basket.length
                ? basket.join(", ")
                : "empty. Add a package from the catalogue."}
            </b>
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="grid min-w-0 flex-[1_1_420px] grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5 rounded-[22px] bg-white p-5 text-ink md:p-7"
        >
          {field(
            "name",
            "Name",
            <Input
              {...inputProps("name")}
              autoComplete="name"
              placeholder="Your name"
            />,
          )}
          {field(
            "phone",
            "Phone",
            <Input
              {...inputProps("phone")}
              type="tel"
              autoComplete="tel"
              placeholder="07xx xxx xxx"
            />,
          )}
          {field(
            "email",
            <>
              Email <span className="text-mute">(optional)</span>
            </>,
            <Input
              {...inputProps("email")}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
            />,
          )}
          {field(
            "location",
            "Location",
            <Input {...inputProps("location")} placeholder="Town or estate" />,
          )}
          {field(
            "service",
            "Service",
            <Select value={form.service} onValueChange={set("service")}>
              <SelectTrigger
                id="q-service"
                className={cn(fieldClass, "w-full data-[size=default]:h-12")}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {serviceOptions.map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
                <SelectItem value="Not sure yet">Not sure yet</SelectItem>
              </SelectContent>
            </Select>,
          )}
          {field(
            "propertyType",
            "Property",
            <Select
              value={form.propertyType}
              onValueChange={set("propertyType")}
            >
              <SelectTrigger
                id="q-propertyType"
                className={cn(fieldClass, "w-full data-[size=default]:h-12")}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {propertyTypes.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>,
          )}
          {field(
            "details",
            "What do you need?",
            <Textarea
              id="q-details"
              name="details"
              rows={3}
              value={form.details}
              onChange={(e) => set("details")(e.target.value)}
              aria-invalid={invalid.includes("details") || undefined}
              placeholder="Appliances, outages, roof type, photos to follow on WhatsApp…"
              className="min-h-24 rounded-xl border-field bg-white px-3.5 py-3 text-[15px] md:text-[15px]"
            />,
            true,
          )}

          <fieldset className="col-span-full">
            <legend className="mb-2 text-[13px] text-ink-2">
              Best way to reach you
            </legend>
            <RadioGroup
              value={form.contactPreference}
              onValueChange={set("contactPreference")}
              className="flex flex-wrap gap-x-[18px] gap-y-2"
            >
              {contactPreferences.map((c) => (
                <div key={c} className="flex items-center gap-2">
                  <RadioGroupItem value={c} id={`pref-${c}`} />
                  <Label htmlFor={`pref-${c}`} className="text-sm font-normal">
                    {c}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </fieldset>

          {/* Spam trap: real visitors never see or fill this */}
          <input
            type="text"
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="absolute -left-[9999px] size-px opacity-0"
          />

          {status.kind !== "idle" && (
            <p
              role="status"
              aria-live="polite"
              className={cn(
                "col-span-full text-sm leading-normal",
                status.kind === "err" && "text-destructive",
                status.kind === "ok" &&
                  "rounded-xl bg-[#e7f6ec] px-3.5 py-3 text-[#156b3a]",
                status.kind === "warn" &&
                  "rounded-xl bg-[#fff4de] px-3.5 py-3 text-ink",
              )}
            >
              {status.body}
            </p>
          )}

          <div className="col-span-full flex flex-wrap gap-2.5">
            <Button
              type="submit"
              size="pill"
              disabled={sending}
              className="flex-[1_1_180px]"
            >
              {sending ? "Sending…" : "Send quote request ↗"}
            </Button>
            <Button
              asChild
              variant="outline"
              size="pill"
              className="flex-[1_1_180px] border-field"
            >
              <a
                href={whatsappUrl(waText(data))}
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon /> WhatsApp us
              </a>
            </Button>
          </div>
        </form>
      </Container>
    </Band>
  );
}

export default function QuotePage() {
  return (
    <>
      <Seo
        title="Request a quote-Ziegtech Automations"
        description="Request a custom quote for solar, battery storage, water heating or electrical works from Ziegtech Automations."
      />
      <PageHero
        photo="valley"
        eyebrow="Get a quote"
        title="Request a quote"
        lead="Pricing is unique to every site. Tell us what you need and we will prepare an itemised quote for you."
      />
      <Steps />
      <QuoteFormSection />
    </>
  );
}
