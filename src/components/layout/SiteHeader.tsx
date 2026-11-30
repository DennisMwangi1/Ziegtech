import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { MenuIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { WhatsAppIcon, ZiegMark } from '@/components/icons'
import { navItems, whatsappUrl } from '@/config/site'

/** Fixed navbar: clear over the hero, a dark pill once the page scrolls. */
export function SiteHeader() {
  const [stuck, setStuck] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed z-40 flex items-center justify-between gap-2.5 text-white transition-all duration-300',
        stuck
          ? 'glass inset-x-2 top-2 rounded-full bg-ink/85 py-2 pr-2 pl-3.5 shadow-[0_12px_32px_rgba(14,30,43,.25)] md:inset-x-[max(16px,calc(50%-620px))] md:top-3 md:pr-3 md:pl-[18px]'
          : 'inset-x-2.5 top-2.5 rounded-[28px] p-4 md:inset-x-4 md:top-4 md:px-8 md:py-[22px]',
      )}
    >
      <Link to="/" aria-label="Ziegtech home" className="inline-flex text-white">
        <ZiegMark className="size-[34px]" />
      </Link>

      <nav aria-label="Main" className="hidden items-center gap-0.5 text-sm lg:flex">
        {navItems.map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            end={n.to === '/'}
            className={({ isActive }) =>
              cn('rounded-full px-3.5 py-2.5 whitespace-nowrap transition-colors hover:bg-white hover:text-ink', isActive && 'bg-white text-ink')
            }
          >
            {n.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-2.5 max-lg:ml-auto">
        <Button asChild variant="glass" size="pill" className="max-[520px]:hidden max-lg:h-10 max-lg:px-4 max-lg:text-[13px]">
          <Link to="/quote">Request a quote ↗</Link>
        </Button>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Open menu"
              className="glass inline-flex size-11 items-center justify-center rounded-full border border-white/50 bg-white/15 text-white lg:hidden"
            >
              <MenuIcon className="size-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[86%] max-w-sm gap-0 p-0">
            <SheetHeader className="border-b border-line p-5">
              <SheetTitle className="flex items-center gap-2.5 font-heading text-lg text-ink">
                <ZiegMark className="size-8 text-ink" /> Ziegtech
              </SheetTitle>
              <SheetDescription>Solar & electrical works</SheetDescription>
            </SheetHeader>
            <nav aria-label="Mobile" className="flex flex-col gap-0.5 p-3">
              {navItems.map((n) => (
                <SheetClose asChild key={n.to}>
                  <NavLink
                    to={n.to}
                    end={n.to === '/'}
                    className={({ isActive }) =>
                      cn('rounded-xl px-4 py-3.5 text-base text-ink transition-colors hover:bg-tile', isActive && 'bg-tile font-semibold')
                    }
                  >
                    {n.label}
                  </NavLink>
                </SheetClose>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-2 p-5">
              <SheetClose asChild>
                <Button asChild size="pill">
                  <Link to="/quote">Request a quote ↗</Link>
                </Button>
              </SheetClose>
              <Button asChild variant="wa" size="pill">
                <a href={whatsappUrl("Hi Ziegtech, I'd like to know more about your services.")} target="_blank" rel="noopener">
                  <WhatsAppIcon /> WhatsApp us
                </a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
