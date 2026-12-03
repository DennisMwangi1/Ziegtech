import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { MotionConfig, motion } from 'motion/react'
import { ease } from '@/lib/motion'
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
    <MotionConfig reducedMotion="user">
    <div className="overflow-x-clip px-2.5 pt-2.5 md:px-4 md:pt-4">
      <ScrollToTop />
      <SiteHeader />
      <main>
        <EditablePage key={pathname} path={pathname}>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            <Outlet />
          </motion.div>
        </EditablePage>
      </main>
      <SiteFooter />
      <motion.a
        initial={{ opacity: 0, scale: 0.6, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 1 }}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.94 }}
        href={whatsappUrl("Hi Ziegtech, I'd like to know more about your services.")}
        target="_blank"
        rel="noopener"
        aria-label="Chat with us on WhatsApp"
        className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-wa p-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(14,30,43,.25)] md:py-3 md:pr-[18px] md:pl-3.5"
      >
        <WhatsAppIcon className="size-7" />
        <span className="max-md:hidden">Chat with us</span>
      </motion.a>
    </div>
    </MotionConfig>
  )
}
