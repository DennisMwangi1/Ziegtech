import { Link } from "react-router";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/config/site";
import { useServices } from "@/lib/collections";
import { Seo } from "@/components/Seo";
import { Blueprint, WhatsAppIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  CaptionedPhoto,
  Container,
  CtaBand,
  PageHero,
  Ticks,
} from "@/components/sections/shared";
import { Reveal } from "@/components/motion";

export default function ServicesPage() {
  const services = useServices();
  return (
    <>
      <Seo
        title="Services-Ziegtech Automations"
        description="Electrical design, solar installation, battery storage, mounting structures and carports, solar water heating, and electrical wiring and repairs."
      />
      <PageHero
        photo="night-roof"
        eyebrow="What we do"
        title="Services"
        lead="From drawings to switch-on: electrical design, solar, storage, water heating and electrical works, done by one team."
      />

      <Container className="flex flex-col gap-16 pt-16 md:gap-24 md:pt-24">
        {services.map((s, i) => (
          <Reveal
            as="article"
            y={48}
            key={s.slug}
            id={s.slug}
            className={cn(
              "flex scroll-mt-24 flex-col gap-6 md:flex-row md:items-center md:gap-12",
              i % 2 === 1 && "md:flex-row-reverse",
            )}
          >
            <div className="relative min-h-[280px] overflow-hidden rounded-[22px] bg-sky md:min-h-[420px] md:flex-[1_1_460px]">
              {s.image ? (
                <CaptionedPhoto src={s.image} alt={s.alt} caption={s.name} />
              ) : (
                <Blueprint />
              )}
            </div>
            <div className="min-w-0 md:flex-[1_1_380px]">
              <span className="inline-block rounded-full bg-tile px-2.5 py-1 text-[13px] font-semibold text-sky-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-[18px] font-heading text-[clamp(30px,3.4vw,44px)] leading-[1.12] font-medium">
                {s.name}
              </h2>
              {s.body && (
                <p className="mt-4 text-base leading-relaxed text-ink-2">
                  {s.body}
                </p>
              )}
              <Ticks items={s.points} className="mb-7 text-[15px]" />
              <div className="flex flex-wrap gap-2">
                <Button asChild size="pill">
                  <Link to={`/quote?service=${encodeURIComponent(s.name)}`}>
                    Request a quote ↗
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="pill"
                  className="border-field"
                >
                  <a
                    href={whatsappUrl(
                      `Hi Ziegtech, I'd like to ask about ${s.name.toLowerCase()}.`,
                    )}
                    target="_blank"
                    rel="noopener"
                  >
                    <WhatsAppIcon /> Ask on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        ))}
      </Container>

      <CtaBand />
    </>
  );
}
