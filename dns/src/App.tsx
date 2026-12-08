import { Header } from './components/site/Header'
import { Hero } from './components/site/Hero'
import { Apps } from './components/site/Apps'
import { Features, Modules, Rules, Install, Faq, Footer } from './components/site/Sections'
import { REPO } from './data/site'
import { ArrowUpRight, Lock, ShieldCheck } from 'lucide-react'

function AppStrip() {
  const picks = [
    'Spotify',
    'YouTube',
    'Locket',
    'PicsArt',
    'Photoshop',
    'CamScanner',
    'WPS Office',
    'Duolingo',
    'ELSA Speak',
    'Calm',
    'VSCO',
    'BeautyPlus',
  ]
  return (
    <div className="border-y border-white/[0.06] bg-white/[0.015] py-3.5">
      <div className="container-fluid flex flex-wrap items-center justify-center gap-x-5 gap-y-2" style={{ paddingInline: 'clamp(1rem, 5vw, 3rem)' }}>
        {picks.map((name) => (
          <span
            key={name}
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-wide text-text-dim whitespace-nowrap"
          >
            <span className="h-1 w-1 rounded-full bg-cyan-core/60" />
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}

function CtaBand() {
  return (
    <section className="relative">
      <div className="section-wrap !py-[clamp(2.5rem,7vw,5rem)]">
        <div className="container-fluid">
          <div className="relative overflow-hidden rounded-[22px] border border-cyan-core/20 bg-gradient-to-br from-cyan-core/[0.09] via-[#0B1019] to-violet-core/[0.09] p-[clamp(1.4rem,4vw,2.6rem)]">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan-core/20 blur-[70px]" />
            <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-core">
                  <Lock size={12} /> open source · {REPO.license}
                </div>
                <h2 className="fs-heading font-extrabold text-text-white mt-2.5">
                  Bắt đầu trong ba phút
                </h2>
                <p className="fs-body text-text-main/70 mt-2 max-w-[52ch]">
                  Cài app proxy, dán một link module, bật chứng chỉ — xong. Không đụng tới hệ thống,
                  không cần Jailbreak.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <a href="#modules" className="btn-primary">
                  Tải module
                </a>
                <a href={REPO.url} target="_blank" rel="noreferrer" className="btn-ghost">
                  Xem trên GitHub
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
            <div className="relative mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-text-dim">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={12} className="text-cyan-core/70" /> 37 script độc lập
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={12} className="text-cyan-core/70" /> 9 bộ rules
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={12} className="text-cyan-core/70" /> cập nhật qua raw URL
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#05070D]">
      <Header />
      <main>
        <Hero />
        <AppStrip />
        <Features />
        <Modules />
        <Apps />
        <Rules />
        <Install />
        <CtaBand />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
