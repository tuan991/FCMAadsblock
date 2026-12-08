import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  GitBranch,
  Layers,
  RefreshCw,
  Shield,
  ShieldCheck,
  Sparkles,
  Unlock,
  Wallet,
  Zap,
} from 'lucide-react'
import { Section } from '../layout/Section'
import { FAQ, FEATURES, MODULES, REPO, RULES, STEPS } from '../../data/site'

const ICONS: Record<string, typeof Zap> = {
  unlock: Unlock,
  zap: Zap,
  shield: Shield,
  layers: Layers,
  refresh: RefreshCw,
  wallet: Wallet,
}

function SectionHead({
  index,
  label,
  title,
  desc,
}: {
  index: string
  label: string
  title: string
  desc?: string
}) {
  return (
    <div className="max-w-[62ch]">
      <div className="flex items-center gap-3">
        <span className="mono-label">{index}</span>
        <span className="h-px w-10 bg-gradient-to-r from-cyan-core/60 to-transparent" />
        <span className="mono-label text-text-dim">{label}</span>
      </div>
      <h2 className="fs-display font-extrabold text-text-white mt-3">{title}</h2>
      {desc && <p className="fs-body text-text-main/70 mt-3">{desc}</p>}
    </div>
  )
}

export function Features() {
  return (
    <Section id="features" className="relative">
      <div className="container-fluid">
        <SectionHead
          index="01"
          label="core"
          title="Một module, cả hệ sinh thái iOS"
          desc="Không phải app riêng lẻ — đây là tầng xử lý HTTPS dùng chung cho mọi ứng dụng proxy phổ biến."
        />
        <div className="grid-auto mt-[clamp(2rem,4vw,3rem)]">
          {FEATURES.map((f, i) => {
            const Icon = ICONS[f.icon] ?? Zap
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="panel panel-hover p-5 md:p-6"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-core/25 bg-cyan-core/[0.08] text-cyan-core">
                  <Icon size={19} strokeWidth={2} />
                </span>
                <h3 className="fs-subheading font-bold text-text-light mt-4">{f.title}</h3>
                <p className="fs-body text-text-main/65 mt-2 leading-relaxed">{f.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

export function Modules() {
  const [copied, setCopied] = useState<string | null>(null)

  const copy = async (url: string, name: string) => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(name)
      window.setTimeout(() => setCopied(null), 1800)
    } catch {
      setCopied(null)
    }
  }

  return (
    <Section id="modules" className="relative">
      <div className="container-fluid">
        <SectionHead
          index="02"
          label="modules"
          title="Chọn đúng định dạng cho app bạn dùng"
          desc="Cùng một nội dung, bốn định dạng file. Copy link raw rồi dán thẳng vào app proxy là xong."
        />

        <div className="grid md:grid-cols-2 gap-4 mt-[clamp(2rem,4vw,3rem)]">
          {MODULES.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="panel panel-hover p-5 flex flex-col md:last:col-span-2"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-cyan-soft">
                    <FileCode2 size={18} strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="fs-subheading font-bold text-text-light leading-snug">{m.name}</h3>
                    <p className="font-mono text-[11px] text-text-dim break-all leading-snug">{m.file}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-gold-core/30 bg-gold-core/10 px-2.5 py-1 font-mono text-[10px] tracking-wide text-gold-soft">
                  {m.badge}
                </span>
              </div>

              <p className="fs-small text-text-main/65 mt-3">{m.note}</p>

              <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-white/[0.07]">
                <span className="font-mono text-[11px] text-text-dim">{m.price} · App Store</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copy(m.url, m.name)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 fs-small font-semibold text-text-light hover:border-cyan-core/40 hover:bg-cyan-core/10 transition-all"
                  >
                    {copied === m.name ? <Check size={13} /> : <Copy size={13} />}
                    {copied === m.name ? 'Đã copy' : 'Copy link'}
                  </button>
                  <a
                    href={m.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-core/15 px-2.5 py-1.5 fs-small font-semibold text-cyan-soft hover:bg-cyan-core/25 transition-all"
                  >
                    <Download size={13} />
                    Tải
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="fs-small text-text-dim mt-5 flex items-start gap-2">
          <ShieldCheck size={15} className="shrink-0 mt-0.5 text-cyan-core/70" />
          Toàn bộ file nằm ngay trên máy chủ này — link tải không phụ thuộc repo bên thứ ba, không sợ
          file bị xoá hay đổi đường dẫn.
        </p>
      </div>
    </Section>
  )
}

export function Rules() {
  return (
    <Section id="rules" className="relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-cyan-core/[0.03] to-transparent" />
      <div className="container-fluid">
        <SectionHead
          index="04"
          label="rule sets"
          title="9 bộ rules chạy song song với module"
          desc="Chặn quảng cáo và tracker toàn máy, đồng thời giữ ngân hàng Việt Nam và game đi đường trực tiếp để không tụt ping."
        />

        <div className="mt-[clamp(2rem,4vw,3rem)] panel overflow-hidden">
          <div className="hidden sm:grid grid-cols-[1.1fr_1.6fr_0.6fr] gap-4 px-5 py-3 border-b border-white/[0.07] font-mono text-[10px] uppercase tracking-[0.16em] text-text-dim">
            <span>file</span>
            <span>mục đích</span>
            <span className="text-right">quy mô</span>
          </div>
          {RULES.map((r, i) => (
            <motion.div
              key={r.file}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              className="grid sm:grid-cols-[1.1fr_1.6fr_0.6fr] gap-1 sm:gap-4 px-5 py-3.5 border-b border-white/[0.05] last:border-0 hover:bg-white/[0.025] transition-colors"
            >
              <span className="font-mono text-[12px] text-cyan-soft">{r.file}</span>
              <span className="fs-small text-text-main/70">{r.note}</span>
              <span className="font-mono text-[11px] text-text-dim sm:text-right">{r.count}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

export function Install() {
  return (
    <Section id="install" className="relative">
      <div className="container-fluid">
        <SectionHead
          index="05"
          label="setup"
          title="Bốn bước, khoảng ba phút"
          desc="Làm đúng thứ tự. Thiếu bước chứng chỉ là toàn bộ module không có tác dụng."
        />

        <div className="grid md:grid-cols-2 gap-4 mt-[clamp(2rem,4vw,3rem)]">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="panel panel-hover p-5 flex gap-4"
            >
              <span className="font-mono text-[26px] font-bold leading-none text-cyan-core/30">
                {s.n}
              </span>
              <div>
                <h3 className="fs-subheading font-bold text-text-light">{s.title}</h3>
                <p className="fs-body text-text-main/65 mt-1.5 leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 panel p-5 border-gold-core/20 bg-gold-core/[0.04]">
          <div className="flex items-start gap-3">
            <Sparkles size={17} className="shrink-0 mt-0.5 text-gold-core" />
            <p className="fs-small text-text-main/80 leading-relaxed">
              <strong className="text-gold-soft">Mẹo:</strong> sau khi bật VPN, nếu app vẫn hiện
              paywall, hãy thoát hẳn ứng dụng (vuốt lên để tắt) rồi mở lại — phần lớn trường hợp là do
              app còn giữ cache cũ trong bộ nhớ.
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <Section id="faq" className="relative">
      <div className="container-fluid">
        <SectionHead index="06" label="faq" title="Câu hỏi thường gặp" />
        <div className="mt-[clamp(2rem,4vw,3rem)] grid gap-3 max-w-[900px]">
          {FAQ.map((item, i) => (
            <div key={item.q} className="panel overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="fs-body font-semibold text-text-light">{item.q}</span>
                <ChevronDown
                  size={17}
                  className={`shrink-0 text-cyan-core transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`}
                />
              </button>
              <div
                className="grid transition-all duration-300"
                style={{ gridTemplateRows: open === i ? '1fr' : '0fr' }}
              >
                <div className="overflow-hidden">
                  <p className="fs-body text-text-main/65 px-5 pb-4 leading-relaxed">{item.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07]">
      <div className="section-wrap !py-10">
        <div className="container-fluid flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-core/30 bg-cyan-core/10">
                <Zap size={15} className="text-cyan-core" />
              </span>
              <span className="font-extrabold text-text-light">
                FCMA
              </span>
            </div>
            <p className="fs-small text-text-dim mt-2 max-w-[46ch] leading-relaxed">
              Dự án module mở cho iOS, giấy phép {REPO.license}. Không liên kết với Apple hay bất kỳ
              nhà phát triển ứng dụng nào trong danh sách.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 fs-small">
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-text-main/70 hover:text-cyan-soft transition-colors"
            >
              <GitBranch size={14} /> FCMA
            </a>
            <span className="inline-flex items-center gap-1.5 text-text-main/70">
              <ExternalLink size={14} /> {REPO.license}
            </span>
            <a href="#top" className="inline-flex items-center gap-1.5 text-text-main/70 hover:text-cyan-soft transition-colors">
              <Sparkles size={14} /> Lên đầu trang
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
