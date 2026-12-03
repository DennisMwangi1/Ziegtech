import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/lib/utils'
import { img } from '@/lib/images'
import { Img, T } from '@/components/editable'
import { Button } from '@/components/ui/button'
import { WhatsAppIcon } from '@/components/icons'
import { site, whatsappUrl } from '@/config/site'
import { motion } from 'motion/react'
import { Reveal, Stagger, StaggerItem } from '@/components/motion'
import { ease } from '@/lib/motion'

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto max-w-[1200px] px-4 md:px-8', className)}>{children}</div>
}

/** Small label above a heading. With `section`, it is editable as field "eyebrow". */
export function Eyebrow({ light, section, shared, children }: { light?: boolean; section?: string; shared?: boolean; children: string }) {
  return (
    <span className={cn('eyebrow', light && 'eyebrow-light')}>
      {section ? <T section={section} field="eyebrow" fallback={children} shared={shared} /> : children}
    </span>
  )
}

/**
 * Section heading: dark first part, muted second part, as in the design.
 * With `section`, both parts are editable (fields "title" and "title_muted").
 */
export function Heading({
  as: Tag = 'h2',
  lead,
  muted,
  light,
  className,
  section,
  shared,
}: {
  as?: 'h1' | 'h2'
  lead: string
  muted?: string
  light?: boolean
  className?: string
  section?: string
  shared?: boolean
}) {
  return (
    <Tag className={cn('mt-[18px] font-heading text-[clamp(30px,3.4vw,44px)] leading-[1.12] font-medium', light && 'text-white', className)}>
      {section ? <T section={section} field="title" fallback={lead} shared={shared} /> : lead}{' '}
      {muted && (
        <span className={light ? 'text-sky-soft' : 'text-mute'}>
          {section ? <T section={section} field="title_muted" fallback={muted} shared={shared} /> : muted}
        </span>
      )}
    </Tag>
  )
}

/** Eyebrow + heading, editable together under one section */
export function SectionHead({ section, eyebrow, lead, muted, light, shared }: { section: string; eyebrow: string; lead: string; muted?: string; light?: boolean; shared?: boolean }) {
  return (
    <>
      <Reveal y={16}>
        <Eyebrow light={light} section={section} shared={shared}>
          {eyebrow}
        </Eyebrow>
      </Reveal>
      <Reveal delay={0.08}>
        <Heading light={light} section={section} shared={shared} lead={lead} muted={muted} />
      </Reveal>
    </>
  )
}

export function SplitHead({ section, eyebrow, lead, muted, note }: { section: string; eyebrow: string; lead: string; muted?: string; note: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div>
        <SectionHead section={section} eyebrow={eyebrow} lead={lead} muted={muted} />
      </div>
      <Reveal delay={0.16} className="max-w-[320px]">
        <T as="p" section={section} field="note" fallback={note} className="m-0 text-sm leading-relaxed text-ink-2" />
      </Reveal>
    </div>
  )
}

const heroLine = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }

/** Hero for inner pages: photo, page title, short intro. Editable in Andishi (section "hero"). */
export function PageHero({ photo, eyebrow, title, lead }: { photo: string; eyebrow: string; title: string; lead: string }) {
  return (
    <section className="relative isolate flex min-h-[380px] flex-col overflow-hidden rounded-[22px] bg-sky pt-[76px] text-white md:min-h-[440px] md:rounded-[28px] md:pt-[90px]">
      <motion.div
        className="absolute inset-0 -z-20"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease }}
      >
        <Img section="hero" field="photo" fallbackSrc={img(photo)} fallbackAlt="" sizes="100vw" priority className="size-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(42,143,208,.78)_0%,rgba(42,143,208,.45)_45%,rgba(14,30,43,.35)_100%)]" />
      <motion.div
        className="mt-auto max-w-[820px] px-4 pt-6 pb-7 md:px-8 md:pt-10 md:pb-11"
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
      >
        <motion.div variants={heroLine}>
          <Eyebrow light section="hero">
            {eyebrow}
          </Eyebrow>
        </motion.div>
        <div className="overflow-hidden pb-[0.08em]">
          <motion.div variants={{ hidden: { y: '105%' }, show: { y: 0, transition: { duration: 1, ease } } }}>
            <T as="h1" section="hero" field="title" fallback={title} className="mt-[18px] block font-heading text-[clamp(52px,8.5vw,124px)] leading-[.9] font-semibold tracking-[-0.06em]" />
          </motion.div>
        </div>
        <motion.div variants={heroLine}>
          <T as="p" section="hero" field="lead" fallback={lead} className="mt-[18px] max-w-[540px] text-base leading-relaxed text-sky-pale" />
        </motion.div>
      </motion.div>
    </section>
  )
}

/** Blue rounded band used for the catalogue and quote sections */
export function Band({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, ease }}
      className={cn('mt-20 rounded-[22px] bg-sky py-16 text-white md:mt-[120px] md:rounded-[28px] md:py-24', className)}
    >
      {children}
    </motion.section>
  )
}

export function CtaBand() {
  return (
    <Band className="py-14 md:py-[72px]">
      <Container className="flex flex-wrap items-end justify-between gap-8">
        <Reveal as="div" delay={0.15} className="max-w-[720px]">
        <h2 className="font-heading text-[clamp(32px,3.8vw,50px)] leading-[1.08] font-medium">
          <T shared section="cta" field="title" fallback="Ready when you are." />{' '}
          <span className="text-sky-soft">
            <T shared section="cta" field="title_muted" fallback="Tell us about your site and get a quote made for it." />
          </span>
        </h2>
        </Reveal>
        <Reveal delay={0.3} className="flex flex-wrap gap-2">
          <Button asChild variant="white" size="pill">
            <Link to="/quote">Request a quote ↗</Link>
          </Button>
          <Button asChild variant="line" size="pill">
            <a href={whatsappUrl("Hi Ziegtech, I'd like to talk about a project.")} target="_blank" rel="noopener">
              <WhatsAppIcon /> WhatsApp us
            </a>
          </Button>
        </Reveal>
      </Container>
    </Band>
  )
}

export function AreaChips() {
  return (
    <Stagger as="ul" gap={0.06} className="mt-7 flex flex-wrap gap-2">
      {site.serviceAreas.map((a) => (
        <StaggerItem as="li" key={a} className={cn('rounded-full px-4 py-2 text-sm font-medium', a === site.hq ? 'bg-ink text-white' : 'bg-tile')}>
          {a}
          {a === site.hq && ' · HQ'}
        </StaggerItem>
      ))}
    </Stagger>
  )
}

export function AreasSection() {
  return (
    <section className="pt-20 md:pt-[120px]">
      <Container>
        <div className="max-w-[820px]">
          <SectionHead shared section="areas" eyebrow="Where we work" lead="Based in Nairobi," muted={`working across ${site.serviceAreas.length} counties.`} />
          <AreaChips />
          {site.address && (
            <p className="mt-5 mb-6 text-sm leading-relaxed text-ink-2">
              Visit us:{' '}
              <a href={site.mapsUrl} target="_blank" rel="noopener" className="text-sky-deep underline">
                {site.address}
              </a>
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <Button asChild size="pill">
              <Link to="/quote">Request a quote ↗</Link>
            </Button>
            <Button asChild variant="outline" size="pill" className="border-field">
              <a href={whatsappUrl('Hi Ziegtech, do you cover my area?')} target="_blank" rel="noopener">
                <WhatsAppIcon /> Ask about your area
              </a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

/**
 * Round tick list used on packages and services. With `section`, each line is
 * editable as `${field}_1`, `${field}_2`… of that shared section.
 */
export function Ticks({ items, section, field = 'point', className }: { items: string[]; section?: string; field?: string; className?: string }) {
  return (
    <Stagger as="ul" gap={0.05} className={cn('mt-[18px] flex flex-col gap-2.5 text-sm', className)}>
      {items.map((t, i) => (
        <StaggerItem as="li" key={t} className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex size-[18px] flex-none items-center justify-center rounded-full bg-ink text-[11px] text-white">
            ✓
          </span>
          {section ? <T shared section={section} field={`${field}_${i + 1}`} fallback={t} /> : t}
        </StaggerItem>
      ))}
    </Stagger>
  )
}

/** Photo with a small caption pill, filling its parent */
export function CaptionedPhoto({ src, alt, caption, sizes = '(max-width:768px) 100vw, 50vw' }: { src: string; alt: string; caption: string; sizes?: string }) {
  return (
    <>
      <img loading="lazy" src={src} sizes={sizes} alt={alt} className="absolute inset-0 size-full animate-fade-in object-cover" />
      <span className="glass absolute bottom-[18px] left-[18px] rounded-full bg-ink/45 px-3 py-2 text-[13px] text-white">{caption}</span>
    </>
  )
}
