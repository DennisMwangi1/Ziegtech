import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { WhatsAppIcon } from '@/components/icons'
import { EditablePage } from '@/components/editable'
import { whatsappUrl } from '@/config/site'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [pathname, hash])
  return null
}

export function Layout() {
  const { pathname } = useLocation()
  return (
    <div className="overflow-x-clip px-2.5 pt-2.5 md:px-4 md:pt-4">
      <ScrollToTop />
      <SiteHeader />
      <main>
        <EditablePage key={pathname} path={pathname}>
          <Outlet />
        </EditablePage>
      </main>
      <SiteFooter />
      <a
        href={whatsappUrl("Hi Ziegtech, I'd like to know more about your services.")}
        target="_blank"
        rel="noopener"
        aria-label="Chat with us on WhatsApp"
        className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-wa p-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(14,30,43,.25)] transition-transform hover:-translate-y-0.5 md:py-3 md:pr-[18px] md:pl-3.5"
      >
        <WhatsAppIcon className="size-7" />
        <span className="max-md:hidden">Chat with us</span>
      </a>
    </div>
  )
}
