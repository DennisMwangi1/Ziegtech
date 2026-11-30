import { prettyWhatsapp, site, whatsappUrl } from '@/config/site'

const YEAR = new Date().getFullYear()

export function SiteFooter() {
  const social = Object.entries(site.social).filter(([, url]) => url)
  const link = 'text-sky-mist hover:text-white'

  return (
    <footer className="mt-20 overflow-hidden rounded-t-[22px] bg-sky-deep pt-16 text-white md:mt-[120px] md:rounded-t-[28px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-8 px-4 text-sm leading-loose text-sky-mist md:px-8">
        <div>
          <div className="font-semibold text-white">Contact</div>
          {site.phone && (
            <div>
              Call: <a className={link} href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
            </div>
          )}
          {site.whatsapp && (
            <div>
              WhatsApp: <a className={link} href={whatsappUrl('Hi Ziegtech')} target="_blank" rel="noopener">{prettyWhatsapp()}</a>
            </div>
          )}
          {site.email && (
            <div className="break-all">
              {site.emailLabel && `${site.emailLabel}: `}
              <a className={link} href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          )}
          {site.address && (
            <div className="py-1 leading-normal">
              <a className={link} href={site.mapsUrl} target="_blank" rel="noopener">{site.address}</a>
            </div>
          )}
          {social.map(([name, url]) => (
            <div key={name}>
              <a className={`${link} capitalize`} href={url} target="_blank" rel="noopener">{name}</a>
            </div>
          ))}
        </div>

        {site.serviceAreas.length > 0 && (
          <div>
            <div className="font-semibold text-white">Areas we serve</div>
            {site.serviceAreas.map((a) => (
              <div key={a}>{a}</div>
            ))}
          </div>
        )}

        {site.licences.length > 0 && (
          <div>
            <div className="font-semibold text-white">Licensed</div>
            {site.licences.map((l) => (
              <div key={l}>{l}</div>
            ))}
          </div>
        )}

        <div className="text-base leading-normal text-white">
          {site.legalName}
          <br />
          <span className="text-xs font-semibold tracking-[.12em] text-amber uppercase">{site.tagline}</span>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1200px] flex-wrap justify-between gap-x-6 gap-y-2 px-4 md:px-8">
        <div className="flex w-full flex-wrap justify-between gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-[13px] text-sky-mist">
          <span>© {YEAR} {site.legalName}</span>
          <span>
            Made by{' '}
            <a href={site.credit.url} target="_blank" rel="noopener" className="font-semibold text-white underline underline-offset-[3px] hover:text-amber">
              {site.credit.name}
            </a>
            <span aria-hidden="true" className="mx-2.5 opacity-60">·</span>
            Managed on{' '}
            <a href={site.managedBy.url} target="_blank" rel="noopener" className="font-semibold text-white underline underline-offset-[3px] hover:text-amber">
              {site.managedBy.name}
            </a>
          </span>
        </div>
      </div>

      <div aria-hidden="true" className="mt-10 mb-[-2.5vw] text-center font-heading text-[17.5vw] leading-[.8] font-semibold tracking-[-0.07em] text-white max-md:text-[21vw]">
        Ziegtech
      </div>
    </footer>
  )
}
