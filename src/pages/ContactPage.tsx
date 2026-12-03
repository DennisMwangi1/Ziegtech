import type { ReactNode } from "react";
import { Link } from "react-router";
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { prettyWhatsapp, site, whatsappUrl } from "@/config/site";
import { Seo } from "@/components/Seo";
import { WhatsAppIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  AreaChips,
  Container,
  PageHero,
  SectionHead,
} from "@/components/sections/shared";
import { T } from "@/components/editable";
import { motion } from "motion/react";
import { Stagger } from "@/components/motion";
import { itemVariants } from "@/lib/motion";

function ContactCard({
  id,
  href,
  external,
  icon,
  label,
  value,
  note,
  primary,
}: {
  id: string;
  href: string;
  external?: boolean;
  icon: ReactNode;
  label: string;
  value: string;
  note: string;
  primary?: boolean;
}) {
  return (
    <motion.a
      variants={itemVariants}
      whileHover={{ y: -4 }}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className={cn(
        "flex flex-col gap-2 rounded-[22px] p-[26px] transition-shadow hover:shadow-[0_16px_40px_rgba(14,30,43,.12)] md:min-h-[230px]",
        primary ? "bg-wa text-white" : "bg-tile text-ink",
      )}
    >
      <span
        className={cn(
          "mb-auto inline-flex size-11 items-center justify-center rounded-full bg-white",
          primary ? "text-[#128C7E]" : "text-sky-deep",
        )}
      >
        {icon}
      </span>
      <span
        className={cn(
          "mt-7 text-[13px]",
          primary ? "text-white/85" : "text-ink-2",
        )}
      >
        {label}
      </span>
      <span className="font-heading text-[21px] leading-tight font-medium tracking-[-0.02em] [overflow-wrap:anywhere]">
        {value}
      </span>
      <T
        as="span"
        section={`card_${id}`}
        field="note"
        fallback={note}
        className={cn(
          "text-[13px] leading-normal",
          primary ? "text-white/85" : "text-ink-2",
        )}
      />
    </motion.a>
  );
}

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact-Ziegtech Automations"
        description="Contact Ziegtech Automations on WhatsApp or by phone, or visit our office at Agriculture House, Harambee Avenue, Nairobi."
      />
      <PageHero
        photo="panel-sky"
        eyebrow="Get in touch"
        title="Contact"
        lead="Chat with us on WhatsApp, give us a call, or visit our office in Nairobi."
      />

      <section className="pt-16 md:pt-24">
        <Stagger gap={0.1} className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[18px] px-4 md:px-8">
          {site.whatsapp && (
            <ContactCard
              id="whatsapp"
              primary
              external
              href={whatsappUrl(
                "Hi Ziegtech, I'd like to talk to you about a project.",
              )}
              icon={<WhatsAppIcon className="size-[22px]" />}
              label="WhatsApp"
              value={prettyWhatsapp()}
              note="Fastest reply. Send photos of your site here."
            />
          )}
          {site.phone && (
            <ContactCard
              id="phone"
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              icon={<PhoneIcon className="size-[22px]" />}
              label="Call us"
              value={site.phone}
              note="Talk to our team directly."
            />
          )}
          {site.email && (
            <ContactCard
              id="email"
              href={`mailto:${site.email}`}
              icon={<MailIcon className="size-[22px]" />}
              label={site.emailLabel ? `Email · ${site.emailLabel}` : "Email"}
              value={site.email}
              note="For technical questions and drawings."
            />
          )}
          {site.address && (
            <ContactCard
              id="office"
              external
              href={site.mapsUrl}
              icon={<MapPinIcon className="size-[22px]" />}
              label="Visit our office"
              value={site.address}
              note="Open in Google Maps →"
            />
          )}
        </Stagger>
      </section>

      <section className="pt-20 md:pt-[120px]">
        <Container className="flex flex-wrap items-stretch gap-12">
          <div className="flex-[1_1_380px]">
            <SectionHead
              shared
              section="areas"
              eyebrow="Where we work"
              lead="Based in Nairobi,"
              muted={`working across ${site.serviceAreas.length} counties.`}
            />
            <AreaChips />
            <p className="mt-5 mb-6 text-sm leading-relaxed text-ink-2">
              Not sure if we cover your area?{" "}
              <a
                href={whatsappUrl("Hi Ziegtech, do you cover my area?")}
                target="_blank"
                rel="noopener"
                className="text-sky-deep underline"
              >
                Ask us on WhatsApp
              </a>
              .
            </p>
            <Button asChild size="pill">
              <Link to="/quote">Request a quote ↗</Link>
            </Button>
          </div>
          <div className="min-h-[300px] flex-[1_1_440px] overflow-hidden rounded-[22px] bg-tile md:min-h-[380px]">
            <iframe
              title="Map showing Agriculture House, Harambee Avenue, Nairobi"
              src={site.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block size-full min-h-[300px] border-0 md:min-h-[380px]"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
