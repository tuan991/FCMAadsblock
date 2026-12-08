import { useEffect, useState } from 'react'
import { GitBranch, Menu, X, Terminal } from 'lucide-react'


const NAV = [
  { href: '#features', label: 'Tính năng' },
  { href: '#modules', label: 'Module' },
  { href: '#apps', label: 'Ứng dụng' },
  { href: '#rules', label: 'Rules' },
  { href: '#install', label: 'Cài đặt' },
  { href: '#faq', label: 'FAQ' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        paddingInline: 'clamp(1rem, 5vw, 3rem)',
        background: scrolled ? 'rgba(5, 7, 13, 0.82)' : 'transparent',
        backdropFilter: scrolled ? 'blur(18px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : '1px solid transparent',
      }}
    >
      <div className="container-fluid flex items-center justify-between h-[64px] md:h-[72px]">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-core/40 bg-cyan-core/10">
            <Terminal size={17} className="text-cyan-core" strokeWidth={2} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-extrabold tracking-tight text-text-light text-[15px]">
              FCMA
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-text-dim uppercase mt-1">
              iOS module lab
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="fs-small font-medium text-text-main/75 hover:text-cyan-soft transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#modules"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 fs-small font-semibold text-text-light hover:border-cyan-core/40 hover:bg-cyan-core/10 transition-all"
          >
            <GitBranch size={15} strokeWidth={2} />
            Tải module
          </a>
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-text-light"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden container-fluid pb-5 pt-1">
          <div className="panel p-3 grid grid-cols-2 gap-2">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 fs-small font-medium text-text-main hover:bg-white/[0.06] hover:text-cyan-soft transition-colors"
              >
                {n.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
