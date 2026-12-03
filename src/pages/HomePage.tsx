import { useState } from "react";
import { Link } from "react-router";
import { ArrowDownIcon, ArrowRightIcon, PlayIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { img } from "@/lib/images";
import { site } from "@/config/site";
import { benefits } from "@/content";
import { useServices } from "@/lib/collections";
import { Seo } from "@/components/Seo";
import { Blueprint } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  AreasSection,
  CaptionedPhoto,
  Container,
  CtaBand,
  SectionHead,
} from "@/components/sections/shared";
import { Img, T } from "@/components/editable";

const fmt = (n: number) => Math.round(n).toLocaleString("en-KE");

function Hero() {
  return (
    <section className="relative isolate flex min-h-[640px] flex-col overflow-hidden rounded-[22px] bg-sky pt-[76px] text-white md:min-h-[760px] md:rounded-[28px] md:pt-[90px]">
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={img("panel-sky")}
        className="absolute inset-0 -z-20 size-full object-cover"
      >
        <source src="hero.mp4" type="video/mp4" />
      </video>
      {""}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(42,143,208,.78)_0%,rgba(42,143,208,.45)_45%,rgba(14,30,43,.35)_100%)]" />
      <T
        as="h1"
        section="hero"
        field="title"
        fallback="Ziegtech"
        className="mt-14 block text-center font-heading text-[21vw] leading-[.85] font-semibold tracking-[-0.07em] md:mt-10 md:text-[17.5vw]"
      />
      <div className="mt-auto flex flex-wrap items-end justify-between gap-6 p-4 md:p-8">
        <Link
          to="/projects"
          className="glass flex items-center gap-3 rounded-full bg-ink/35 py-2.5 pr-4 pl-2.5 text-sm text-white hover:bg-ink/50"
        >
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-white text-sky-deep">
            <PlayIcon className="size-4 fill-current" />
          </span>
          <T
            section="hero"
            field="projects_link"
            fallback="See our latest installs"
          />
        </Link>
        <div className="glass w-full rounded-[18px] bg-ink/35 p-5 md:max-w-[340px]">
          <T
            as="p"
            section="hero"
            field="tagline"
            fallback={site.tagline}
            className="mb-2 text-[11px] font-semibold tracking-[.14em] text-amber uppercase"
          />
          <T
            as="p"
            section="hero"
            field="intro"
            fallback={`Electrical design, solar installations, battery storage and electrical works for homes, businesses and institutions across ${site.serviceArea}.`}
            className="text-[15px] leading-relaxed"
          />
          <div className="mt-4 flex flex-wrap gap-2">
            <Button asChild variant="white" size="pill">
              <Link to="/quote">Get a quote ↗</Link>
            </Button>
            <Button asChild variant="line" size="pill">
              <Link to="/catalogue">Catalogue</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Estimator() {
  const [bill, setBill] = useState(15000);
  const pct = site.savingsPercent;
  return (
    <div className="flex flex-[0_1_360px] flex-col gap-3.5 rounded-[22px] bg-tile p-[26px]">
      <div className="flex justify-between text-sm font-semibold">
        <span>Savings estimator</span>
        <span className="font-normal text-mute">per month</span>
      </div>
      <label htmlFor="bill" className="text-[13px] text-ink-2">
        Your monthly bill: <b className="text-ink">KES {fmt(bill)}</b>
      </label>
      <Slider
        id="bill"
        min={2000}
        max={100000}
        step={1000}
        value={[bill]}
        onValueChange={(v) => setBill(v[0])}
        aria-label="Monthly electricity bill in KES"
        className="my-1"
      />
      <div className="font-heading text-[42px] font-semibold md:text-[52px]">
        KES {fmt((bill * pct) / 100)}
      </div>
      <T
        as="p"
        section="estimator"
        field="note"
        fallback={`A rough guide, assuming solar covers about ${pct}% of your bill. Every site is different. Your quote gives you the real figure.`}
        className="text-[13px] leading-normal text-ink-2"
      />
      <Button asChild size="pill">
        <Link to="/quote">Get an exact figure</Link>
      </Button>
    </div>
  );
}

function Benefits() {
  return (
    <section className="pt-20 text-center md:pt-[120px]">
      <Container>
        <SectionHead
          section="benefits"
          eyebrow="Why go solar with us"
          lead="Lower bills, steady power,"
          muted="one trusted contractor."
        />
        <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[18px] text-left">
          {benefits.map((b, i) => (
            <article key={b.title}>
              <T
                as="div"
                section={`benefit_${i + 1}`}
                field="title"
                fallback={b.title}
                className="border-b border-line pb-3 text-[15px] font-semibold"
              />
              <div className="group relative isolate mt-3.5 flex h-[300px] items-end overflow-hidden rounded-[22px] bg-sky p-[18px] text-white">
                <Img
                  section={`benefit_${i + 1}`}
                  field="photo"
                  fallbackSrc={img(b.photo, 800)}
                  fallbackAlt={b.alt}
                  sizes="(max-width:768px) 100vw, 33vw"
                  className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <T
                  as="p"
                  section={`benefit_${i + 1}`}
                  field="body"
                  fallback={b.body}
                  className="glass rounded-xl bg-ink/45 px-3.5 py-3 text-sm leading-normal"
                />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ServicesTabs() {
  const services = useServices();
  const [on, setOn] = useState(1);
  const s = services[Math.min(on, services.length - 1)];
  return (
    <section id="services" className="pt-20 md:pt-[120px]">
      <Container>
        <SectionHead
          section="services"
          eyebrow="What we do"
          lead="From drawings"
          muted="to switch-on."
        />
        <div className="mt-10 flex flex-wrap items-stretch gap-10">
          <div
            className="relative min-h-[280px] flex-[1_1_100%] overflow-hidden rounded-[22px] bg-sky md:min-h-[420px] md:flex-[1_1_440px]"
            aria-live="polite"
          >
            {s.image ? (
              <CaptionedPhoto
                key={s.slug}
                src={s.image}
                alt={s.alt}
                caption={s.name}
              />
            ) : (
              <Blueprint />
            )}
          </div>
          <div className="flex min-w-0 flex-[1_1_400px] flex-col">
            {services.map((x, i) => {
              const active = x === s;
              return (
                <div key={x.slug} className="border-b border-line">
                  <button
                    type="button"
                    aria-expanded={active}
                    onClick={() => setOn(i)}
                    className={cn(
                      "flex min-h-16 w-full items-center justify-between gap-3 text-left font-heading text-xl font-medium tracking-[-0.02em] transition-colors hover:text-ink",
                      active ? "text-ink" : "text-mute",
                    )}
                  >
                    {x.name}
                    {active ? (
                      <ArrowDownIcon className="size-5" />
                    ) : (
                      <ArrowRightIcon className="size-5" />
                    )}
                  </button>
                  {active && (
                    <p className="mb-5 animate-fade-in text-[15px] leading-relaxed text-ink-2">
                      {x.body}
                      <br />
                      <Link
                        to={`/quote?service=${encodeURIComponent(x.name)}`}
                        className="mt-2.5 inline-block text-sm font-semibold text-sky-deep"
                      >
                        Request a quote for this →
                      </Link>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <p className="mt-7 text-right text-[15px] font-semibold">
          <Link to="/services" className="text-sky-deep">
            Explore all services →
          </Link>
        </p>
      </Container>
    </section>
  );
}

function Testimonials() {
  if (!site.testimonials.length) return null;
  return (
    <section className="pt-20 md:pt-[120px]">
      <Container>
        <SectionHead
          section="testimonials"
          eyebrow="Testimonials"
          lead="Trusted by clients"
          muted={`across ${site.serviceArea}.`}
        />
        <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[18px]">
          {site.testimonials.map((t) => (
            <figure
              key={t.name + t.quote}
              className="flex min-h-[220px] flex-col gap-7 rounded-[22px] bg-tile p-[26px]"
            >
              <blockquote className="text-base leading-relaxed">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3 text-sm">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-sky-soft font-semibold text-sky-deep">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <b>{t.name}</b>
                  {t.town && (
                    <small className="block text-[13px] text-ink-2">
                      {t.town}
                    </small>
                  )}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Seo
        title="Ziegtech Automations-Solar & Electrical Works"
        description="Ziegtech Automations designs and installs solar power, battery storage, solar water heating, mounting structures and electrical works. Request a quote or chat with us on WhatsApp."
      />
      <Hero />
      <section className="pt-[72px] md:pt-[110px]">
        <Container className="flex flex-wrap items-center gap-9 md:gap-14">
          <Estimator />
          <div className="min-w-0 flex-[1_1_480px]">
            <SectionHead
              section="about"
              eyebrow="About us"
              lead="We design and build electrical and solar systems that cut costs, keep the power on"
              muted="and are documented for the long run."
            />
          </div>
        </Container>
      </section>
      <Benefits />
      <ServicesTabs />
      <AreasSection />
      <Testimonials />
      <CtaBand />
    </>
  );
}
