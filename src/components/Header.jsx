import { useEffect, useState } from 'react'
import Container from './Container.jsx'
import { CloseIcon, MenuIcon } from './Icons.jsx'
import { site } from '../data/site.js'

const links = [
  { href: '#projects', label: 'Layihələr' },
  { href: '#contact', label: 'Əlaqə' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled || open
          ? 'border-slate-200/80 bg-slate-50/85 backdrop-blur-md'
          : 'border-transparent bg-slate-50/0'
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-md text-sm font-semibold text-slate-900"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-8 place-items-center rounded-lg bg-sky-100 text-xs font-bold text-sky-800">
            {site.initials}
          </span>
          <span>{site.name}</span>
        </a>

        <nav aria-label="Əsas naviqasiya" className="hidden sm:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-sky-50 hover:text-slate-900"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 grid size-10 place-items-center rounded-lg text-slate-700 transition-colors hover:bg-sky-50 sm:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Menyunu bağla' : 'Menyunu aç'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
      </Container>

      {open && (
        <nav id="mobile-nav" aria-label="Mobil naviqasiya" className="border-t border-slate-200/80 sm:hidden">
          <Container>
            <ul className="flex flex-col py-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-2 py-3 text-base font-medium text-slate-700 hover:bg-sky-50"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  )
}
