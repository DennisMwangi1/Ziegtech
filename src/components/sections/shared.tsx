import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/lib/utils'
import { img, srcSet } from '@/lib/images'
import { Img, T } from '@/components/editable'
import { Button } from '@/components/ui/button'
import { WhatsAppIcon } from '@/components/icons'
import { site, whatsappUrl } from '@/config/site'

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto max-w-[1200px] px-4 md:px-8', className)}>{children}</div>
}

export function Eyebrow({ light, children }: { light?: boolean; children: ReactNode }) {
  return <span className={cn('eyebrow', light && 'eyebrow-light')}>{children}</span>
}

/** Section heading: dark first part, muted second part, as in the design */
export function Heading({ as: Tag = 'h2', lead, muted, light, className }: { as?: 'h1' | 'h2'; lead: ReactNode; muted?: ReactNode; light?: boolean; className?: string }) {
  return (
    <Tag className={cn('mt-[18px] font-heading text-[clamp(30px,3.4vw,44px)] leading-[1.12] font-medium', light && 'text-white', className)}>
      {lead} {muted && <span className={light ? 'text-sky-soft' : 'text-mute'}>{muted}</span>}
    </Tag>
  )
}

export function SplitHead({ eyebrow, lead, muted, note }: { eyebrow: string; lead: ReactNode; muted?: ReactNode; note: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading lead={lead} muted={muted} />
      </div>
      <p className="m-0 max-w-[320px] text-sm leading-relaxed text-ink-2">{note}</p>
    </div>
  )
}

/** Hero for inner pages: photo, page title, short intro. Editable in Andishi (section "hero"). */
export function PageHero({ photo, eyebrow, title, lead }: { photo: string; eyebrow: string; title: string; lead: string }) {
  return (
    <section className="relative isolate flex min-h-[380px] flex-col overflow-hidden rounded-[22px] bg-sky pt-[76px] text-white md:min-h-[440px] md:rounded-[28px] md:pt-[90px]">
      <Img section="hero" field="photo" fallbackSrc={img(photo)} fallbackAlt="" sizes="100vw" priority className="absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(42,143,208,.78)_0%,rgba(42,143,208,.45)_45%,rgba(14,30,43,.35)_100%)]" />
      <div className="mt-auto max-w-[820px] px-4 pt-6 pb-7 md:px-8 md:pt-10 md:pb-11">
        <Eyebrow light><T section="hero" field="eyebrow" fallback={eyebrow} /></Eyebrow>
        <T as="h1" section="hero" field="title" fallback={title} className="mt-[18px] block font-heading text-[clamp(52px,8.5vw,124px)] leading-[.9] font-semibold tracking-[-0.06em]" />
        <T as="p" section="hero" field="lead" fallback={lead} className="mt-[18px] max-w-[540px] text-base leading-relaxed text-sky-pale" />
      </div>
    </section>
  )
}

/** Blue rounded band used for the catalogue and quote sections */
export function Band({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn('mt-20 rounded-[22px] bg-sky py-16 text-white md:mt-[120px] md:rounded-[28px] md:py-24', className)}>
      {children}
    </section>
  )
}

export function CtaBand() {
  return (
    <Band className="py-14 md:py-[72px]">
      <Container className="flex flex-wrap items-end justify-between gap-8">
        <h2 className="max-w-[720px] font-heading text-[clamp(32px,3.8vw,50px)] leading-[1.08] font-medium">
          Ready when you are. <span className="text-sky-soft">Tell us about your site and get a quote made for it.</span>
        </h2>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="white" size="pill">
            <Link to="/quote">Request a quote ↗</Link>
          </Button>
          <Button asChild variant="line" size="pill">
            <a href={whatsappUrl("Hi Ziegtech, I'd like to talk about a project.")} target="_blank" rel="noopener">
              <WhatsAppIcon /> WhatsApp us
            </a>
          </Button>
        </div>
      </Container>
    </Band>
  )
}

export function AreaChips() {
  return (
    <ul className="mt-7 flex flex-wrap gap-2">
      {site.serviceAreas.map((a) => (
        <li key={a} className={cn('rounded-full px-4 py-2 text-sm font-medium', a === site.hq ? 'bg-ink text-white' : 'bg-tile')}>
          {a}
          {a === site.hq && ' · HQ'}
        </li>
      ))}
    </ul>
  )
}

export function AreasSection() {
  return (
    <section className="pt-20 md:pt-[120px]">
      <Container>
        <div className="max-w-[820px]">
          <Eyebrow>Where we work</Eyebrow>
          <Heading lead="Based in Nairobi," muted={`working across ${site.serviceAreas.length} counties.`} />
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

/** Round tick list used on packages and services */
export function Ticks({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('mt-[18px] flex flex-col gap-2.5 text-sm', className)}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-2.5">
          <span aria-hidden="true" className="inline-flex size-[18px] flex-none items-center justify-center rounded-full bg-ink text-[11px] text-white">
            ✓
          </span>
          {t}
        </li>
      ))}
    </ul>
  )
}

/** Photo with a small caption pill, filling its parent */
export function CaptionedPhoto({ photo, alt, caption, sizes = '(max-width:768px) 100vw, 50vw' }: { photo: string; alt: string; caption: string; sizes?: string }) {
  return (
    <>
      <img loading="lazy" src={img(photo)} srcSet={srcSet(photo)} sizes={sizes} alt={alt} className="absolute inset-0 size-full animate-fade-in object-cover" />
      <span className="glass absolute bottom-[18px] left-[18px] rounded-full bg-ink/45 px-3 py-2 text-[13px] text-white">{caption}</span>
    </>
  )
}
