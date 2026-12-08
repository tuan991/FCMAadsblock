import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Code2, X } from 'lucide-react'
import { Section } from '../layout/Section'
import { APPS, CATEGORIES, type Category } from '../../data/site'

export function Apps() {
  const [active, setActive] = useState<Category | 'all'>('all')
  const [query, setQuery] = useState('')

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return APPS.filter((a) => (active === 'all' ? true : a.category === active)).filter((a) =>
      q ? a.name.toLowerCase().includes(q) || a.note.toLowerCase().includes(q) : true,
    )
  }, [active, query])

  return (
    <Section id="apps" className="relative">
      <div className="container-fluid">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[62ch]">
            <div className="flex items-center gap-3">
              <span className="mono-label">03</span>
              <span className="h-px w-10 bg-gradient-to-r from-cyan-core/60 to-transparent" />
              <span className="mono-label text-text-dim">apps</span>
            </div>
            <h2 className="fs-display font-extrabold text-text-white mt-3">
              {APPS.length} ứng dụng, mỗi app một script riêng
            </h2>
            <p className="fs-body text-text-main/70 mt-3">
              Bật cái bạn cần, tắt cái bạn không dùng. Danh sách dưới đây lấy trực tiếp từ thư mục{' '}
              <code className="font-mono text-[0.9em] text-cyan-soft">Module/js/</code> của repo.
            </p>
          </div>

          <div className="relative w-full lg:w-[300px]">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-dim pointer-events-none"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm ứng dụng..."
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] pl-10 pr-9 py-2.5 fs-small text-text-light placeholder:text-text-dim outline-none focus:border-cyan-core/50 focus:bg-cyan-core/[0.06] transition-all"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Xoá tìm kiếm"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-dim hover:text-cyan-soft"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map((c) => {
            const count = c.id === 'all' ? APPS.length : APPS.filter((a) => a.category === c.id).length
            const on = active === c.id
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActive(c.id)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 fs-small font-semibold transition-all ${
                  on
                    ? 'border-cyan-core/50 bg-cyan-core/15 text-cyan-soft'
                    : 'border-white/10 bg-white/[0.03] text-text-main/70 hover:border-white/20 hover:text-text-light'
                }`}
              >
                <span className="hidden sm:inline">{c.label}</span>
                <span className="sm:hidden">{c.short}</span>
                <span className="ml-1.5 font-mono text-[10px] opacity-60">{count}</span>
              </button>
            )
          })}
        </div>

        <div className="grid-auto mt-6">
          <AnimatePresence mode="popLayout">
            {list.map((a) => (
              <motion.div
                key={a.name}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22 }}
                className="panel panel-hover p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="fs-body font-bold text-text-light leading-snug">{a.name}</h3>
                  <span className="shrink-0 rounded-md border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-text-dim">
                    {a.category === 'photo'
                      ? 'media'
                      : a.category === 'entertainment'
                        ? 'audio'
                        : a.category === 'tools'
                          ? 'util'
                          : a.category === 'study'
                            ? 'learn'
                            : 'life'}
                  </span>
                </div>
                <p className="fs-small text-text-main/60 mt-1.5 leading-relaxed">{a.note}</p>
                <div className="mt-3 flex items-center gap-1.5 text-text-dim">
                  <Code2 size={12} className="shrink-0 text-cyan-core/60" />
                  <span className="font-mono text-[10.5px] break-all">{a.script}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {list.length === 0 && (
          <div className="panel p-8 text-center mt-6">
            <p className="fs-body text-text-main/70">
              Không tìm thấy ứng dụng khớp với "<span className="text-cyan-soft">{query}</span>".
            </p>
            <p className="fs-small text-text-dim mt-1.5">
              Thử từ khoá khác, hoặc xem toàn bộ {APPS.length} ứng dụng.
            </p>
          </div>
        )}
      </div>
    </Section>
  )
}
