import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Cpu, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import { APPS, MODULES, REPO, RULES } from '../../data/site'

const BOOT = [
  { text: '[ + ] Initializing FCMA ' + 'v3.2.6-apex...', tone: 'dim' },
  { text: '[ + ] Loading 37 scripts / 9 rule sets...', tone: 'dim' },
  { text: '[ + ] Bypassing receipt & paywall checks...', tone: 'dim' },
  { text: '[ ✓ ] 68+ ứng dụng đã sẵn sàng.', tone: 'ok' },
]

function useTypewriter(lines: { text: string; tone: string }[]) {
  const [shown, setShown] = useState<string[]>([''])
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    if (idx >= lines.length) return
    const full = lines[idx].text
    let i = 0
    const t = window.setInterval(() => {
      i += 1
      setShown((prev) => {
        const next = [...prev]
        next[idx] = full.slice(0, i)
        return next
      })
      if (i >= full.length) {
        window.clearInterval(t)
        window.setTimeout(() => {
          setShown((prev) => [...prev, ''])
          setIdx((v) => v + 1)
        }, 420)
      }
    }, 26)
    return () => window.clearInterval(t)
  }, [idx, lines])

  return { shown, done: idx >= lines.length }
}

export function Hero() {
  const { shown, done } = useTypewriter(BOOT)
  const stats = useMemo(
    () => [
      { value: `${APPS.length}`, label: 'ứng dụng hỗ trợ' },
      { value: '37', label: 'script độc lập' },
      { value: `${RULES.length}`, label: 'bộ rules' },
      { value: `${MODULES.length}`, label: 'định dạng proxy' },
    ],
    [],
  )

  return (
    <section id="top" className="relative overflow-hidden pt-[104px] md:pt-[128px]">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: 'var(--gradient-hero)' }}
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-faint [background-size:52px_52px] opacity-[0.55] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000_35%,transparent_100%)]" />

      <div className="section-wrap pt-0 pb-[clamp(2.5rem,7vw,5rem)]">
        <div className="container-fluid grid lg:grid-cols-[1.05fr_0.95fr] gap-[clamp(2rem,4vw,3.5rem)] items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-core/25 bg-cyan-core/[0.07] px-3 py-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-core shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
              <span className="font-mono text-[11px] tracking-wider text-cyan-soft">
                {REPO.version}
              </span>
              <span className="h-3 w-px bg-white/15" />
              <span className="font-mono text-[11px] tracking-wider text-text-dim">
                {REPO.updated}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06 }}
              className="fs-hero font-extrabold mt-5 text-text-white"
            >
              Mở khoá <span className="grad-text">Premium</span>.
              <br />
              Không cần Jailbreak.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="fs-body text-text-main/75 mt-5 max-w-[54ch]"
            >
              Bộ module HTTPS cho iOS: mở khoá tính năng trả phí, gỡ quảng cáo và watermark trên{' '}
              <strong className="text-text-light font-semibold">{APPS.length} ứng dụng</strong>, chạy
              trên Shadowrocket, Loon, Surge và LanceX. Cài một lần, dùng cho cả máy.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a href="#modules" className="btn-primary">
                <Zap size={16} strokeWidth={2.2} />
                Tải module
              </a>
              <a href="#install" className="btn-ghost">
                Hướng dẫn cài
                <ArrowDown size={15} strokeWidth={2.2} />
              </a>
              <a
                href="#apps"
                className="inline-flex items-center gap-1.5 fs-small font-semibold text-cyan-soft hover:text-cyan-core transition-colors px-1"
              >
                Xem {APPS.length} ứng dụng
                <ArrowUpRight size={14} strokeWidth={2.4} />
              </a>
            </motion.div>

            <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="panel px-3.5 py-3">
                  <div className="fs-stat font-extrabold text-text-white">{s.value}</div>
                  <div className="fs-small text-text-dim mt-0.5 leading-snug">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="relative"
          >
            <div className="pointer-events-none absolute inset-0 -z-10 rounded-[32px] bg-cyan-core/10 blur-[60px] animate-glow-pulse" />
            <div className="panel overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
              <div className="flex items-center gap-2 border-b border-white/[0.07] px-3.5 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                <span className="ml-2 font-mono text-[11px] text-text-dim tracking-wide">
                  unlocker@ios — zsh
                </span>
                <span className="ml-auto inline-flex items-center gap-1 font-mono text-[10px] text-cyan-core/80">
                  <Cpu size={11} /> live
                </span>
              </div>

              <div className="relative p-4 md:p-5 font-mono text-[12px] md:text-[12.5px] leading-[1.9] min-h-[220px]">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-cyan-core/[0.07] to-transparent animate-scan" />
                {shown.map((line, i) => {
                  const tone = BOOT[i]?.tone
                  return (
                    <div
                      key={i}
                      className={
                        tone === 'ok'
                          ? 'text-[#4ADE80]'
                          : i === 0
                            ? 'text-cyan-soft'
                            : 'text-text-main/70'
                      }
                    >
                      {line}
                      {i === shown.length - 1 && !done && (
                        <span className="ml-0.5 inline-block h-3.5 w-2 translate-y-[2px] bg-cyan-core animate-blink" />
                      )}
                    </div>
                  )
                })}
                {done && (
                  <div className="mt-3 flex items-center gap-2 text-[#4ADE80]">
                    <ShieldCheck size={14} />
                    <span>active • 0 lỗi</span>
                    <span className="ml-0.5 inline-block h-3.5 w-2 translate-y-[2px] bg-cyan-core animate-blink" />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 border-t border-white/[0.07] divide-x divide-white/[0.07]">
                {[
                  { l: 'MITM', v: 'HTTPS' },
                  { l: 'Giấy phép', v: REPO.license },
                  { l: 'iOS', v: '15+' },
                ].map((x) => (
                  <div key={x.l} className="px-3 py-2.5 text-center">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-text-dim">
                      {x.l}
                    </div>
                    <div className="fs-small font-semibold text-text-light mt-0.5">{x.v}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden sm:flex absolute -bottom-5 right-4 lg:-left-4 lg:right-auto items-center gap-2 rounded-xl border border-gold-core/25 bg-[#0B1019]/90 px-3 py-2 backdrop-blur">
              <Sparkles size={14} className="text-gold-core" />
              <span className="fs-small font-semibold text-gold-soft">Miễn phí trọn đời</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
