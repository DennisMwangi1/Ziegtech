import { Link } from "react-router";
import { cn } from "@/lib/utils";
import { useBasket } from "@/lib/basket";
import { whatsappUrl } from "@/config/site";
import { usePackages } from "@/lib/collections";
import { Seo } from "@/components/Seo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Band,
  Container,
  PageHero,
  SectionHead,
  Ticks,
} from "@/components/sections/shared";
import { Stagger, StaggerItem } from "@/components/motion";

export default function CataloguePage() {
  const { basket, toggle } = useBasket();
  const packages = usePackages();
  return (
    <>
      <Seo
        title="Catalogue-Ziegtech Automations"
        description="Solar packages for homes, businesses and institutions, and solar hot water, each priced for your site."
      />
      <PageHero
        photo="forest"
        eyebrow="Catalogue"
        title="Packages"
        lead="Start from a package and we will tailor it to your site. Add the ones you like to your quote basket."
      />

      <Band id="catalogue" className="mt-16 md:mt-24">
        <Container className="text-center">
          <SectionHead
            light
            section="packages"
            eyebrow="Catalogue"
            lead="Pick a package,"
            muted="we'll tailor it to your site."
          />
          <Stagger gap={0.12} className="mt-[52px] grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] items-center gap-[18px] text-left">
            {packages.map((p) => {
              const added = basket.includes(p.name);
              return (
                <StaggerItem
                  as="article"
                  whileHover={{ y: -6 }}
                  key={p.id}
                  className={cn(
                    "flex flex-col rounded-3xl bg-white p-[26px] text-ink",
                    p.featured &&
                      "px-7 py-[34px] shadow-[0_24px_60px_rgba(14,30,43,0.25)]",
                  )}
                >
                  <div className="-mx-2 -mt-2 mb-[18px] h-[170px] overflow-hidden rounded-2xl">
                    <img
                      loading="lazy"
                      src={p.image}
                      alt=""
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[17px] font-semibold">{p.name}</span>
                    {p.badge && (
                      <Badge className="rounded-full bg-ink px-2.5 py-1 text-xs whitespace-nowrap text-white">
                        {p.badge}
                      </Badge>
                    )}
                  </div>
                  {p.description && (
                    <p className="mt-2.5 text-sm leading-normal text-ink-2">
                      {p.description}
                    </p>
                  )}
                  <div className="mt-[18px] font-heading text-[26px] font-semibold">
                    Custom quote
                    <span className="mt-1 block font-sans text-sm font-normal tracking-normal text-ink-2">
                      Priced for your site after a quick assessment
                    </span>
                  </div>
                  <Ticks items={p.items} />
                  <Button
                    type="button"
                    size="pill"
                    aria-pressed={added}
                    onClick={() => toggle(p.name)}
                    className={cn(
                      "mt-6 w-full",
                      added && "bg-sky-soft text-ink hover:bg-sky-soft/80",
                    )}
                  >
                    {added ? "Added to quote ✓" : "Add to quote"}
                  </Button>
                </StaggerItem>
              );
            })}
          </Stagger>
          <p className="mt-9 text-[15px] text-sky-pale">
            Every package is priced for your site after we understand your
            needs. Need something not listed?{" "}
            <a
              href={whatsappUrl(
                "Hi Ziegtech, I'd like to ask about a service that isn't in your catalogue.",
              )}
              target="_blank"
              rel="noopener"
              className="text-white underline"
            >
              Ask us on WhatsApp →
            </a>
          </p>
        </Container>
      </Band>

      <Container className="flex flex-col items-center gap-4 pt-14 text-center">
        <p className="text-[15px] text-ink-2">
          Quote basket:{" "}
          <b className="text-ink">
            {basket.length ? basket.join(", ") : "empty. Add a package above."}
          </b>
        </p>
        <Button asChild size="pill">
          <Link to="/quote">Continue to quote request ↗</Link>
        </Button>
      </Container>
    </>
  );
}
