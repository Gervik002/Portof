import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
} from 'motion/react'
import { ArrowUpRight, X } from 'lucide-react'
import { projects, t, ui, type Metric, type Project } from './content'
import { useApp, useFinePointer } from './lib'

export function Work() {
  const { lang } = useApp()
  const fine = useFinePointer()
  const [hover, setHover] = useState<number | null>(null)
  const [open, setOpen] = useState<Project | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 })

  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-24 sm:px-8 md:py-36">
      <Header n="02" title={t(ui.workTitle, lang)} aside={fine ? t(ui.workHint, lang) : undefined} />

      <ul
        className="relative border-t border-line"
        onMouseMove={(e) => {
          x.set(e.clientX)
          y.set(e.clientY)
        }}
        onMouseLeave={() => setHover(null)}
      >
        {projects.map((p, i) => (
          <li key={p.slug} className="border-b border-line">
            <button
              type="button"
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              onClick={() => setOpen(p)}
              className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 py-6 text-left transition-colors sm:grid-cols-[3rem_1fr_12rem_4rem] md:py-8"
            >
              <span className="font-mono text-xs text-muted tnum">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span
                  className={`block font-serif text-2xl leading-tight transition-[color,transform] duration-500 ease-out-quint sm:text-3xl md:text-[2.6rem] ${
                    hover !== null && hover !== i ? 'text-muted' : 'text-ink'
                  } group-hover:translate-x-2`}
                >
                  {t(p.title, lang)}
                  {p.badge && (
                    <span className="ml-3 inline-block -translate-y-1.5 rounded-full border border-hanko px-2 py-0.5 align-middle font-mono text-[10px] uppercase tracking-wider text-hanko">
                      {t(p.badge, lang)}
                    </span>
                  )}
                </span>
                <span className="mt-2 block max-w-xl text-sm text-muted">{t(p.summary, lang)}</span>
                {!fine && (
                  <img
                    src={p.cover}
                    alt=""
                    loading="lazy"
                    className="mt-4 aspect-[16/10] w-full rounded-md border border-line object-cover"
                  />
                )}
              </span>
              <span className="hidden font-mono text-xs uppercase tracking-wider text-muted sm:block">
                {t(p.kicker, lang)}
              </span>
              <span className="flex items-center justify-end gap-2 font-mono text-xs text-muted tnum">
                {p.year}
                <ArrowUpRight
                  aria-hidden
                  className="size-4 text-hanko opacity-0 transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {fine && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
          style={{ x: sx, y: sy }}
        >
          <AnimatePresence>
            {hover !== null && (
              <motion.div
                key="preview"
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative ml-8 -mt-28 h-56 w-80 overflow-hidden rounded-md border border-line bg-paper-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)]"
              >
                {projects.map((p, i) => (
                  <img
                    key={p.slug}
                    src={p.cover}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
                    style={{ opacity: hover === i ? 1 : 0 }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      <AnimatePresence>{open && <Detail p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}

export function Header({ n, title, aside }: { n: string; title: string; aside?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
      <h2 className="flex items-baseline gap-4 font-serif text-4xl tracking-tight md:text-6xl">
        <span className="font-mono text-xs tracking-normal text-hanko">{n}</span>
        {title}
      </h2>
      {aside && <p className="font-mono text-xs text-muted">{aside}</p>}
    </div>
  )
}

function Detail({ p, onClose }: { p: Project; onClose: () => void }) {
  const { lang } = useApp()
  const ref = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('a,button,[tabindex="0"]')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    window.dispatchEvent(new Event('lenis:stop'))
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      window.dispatchEvent(new Event('lenis:start'))
      prev?.focus()
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex justify-end"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
    >
      <button aria-label={t(ui.close, lang)} className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]" onClick={onClose} />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dlg-title"
        data-lenis-prevent
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%', transition: { duration: 0.3, ease: [0.4, 0, 1, 1] } }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full max-w-3xl overflow-y-auto overscroll-contain border-l border-line bg-paper"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper/90 px-5 py-4 backdrop-blur sm:px-10">
          <span className="font-mono text-xs uppercase tracking-wider text-muted">
            {t(p.kicker, lang)} · {p.year}
          </span>
          <button
            ref={closeRef}
            onClick={onClose}
            className="flex size-11 items-center justify-center rounded-full border border-line transition-colors hover:border-ink"
            aria-label={t(ui.close, lang)}
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="px-5 pb-20 pt-10 sm:px-10">
          <h3 id="dlg-title" className="font-serif text-4xl leading-[1.05] tracking-tight md:text-5xl">
            {t(p.title, lang)}
          </h3>
          <p className="mt-5 text-lg text-ink-2">{t(p.summary, lang)}</p>

          {p.metrics && (
            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-4">
              {p.metrics.map((m) => (
                <MetricCell key={m.label} m={m} />
              ))}
            </div>
          )}

          <div className="mt-10 space-y-5 text-[17px] leading-relaxed text-ink-2">
            {p.body.map((b, i) => (
              <p key={i}>{t(b, lang)}</p>
            ))}
          </div>

          {p.matrix && <ConfusionMatrix />}

          <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-muted">{t(ui.role_, lang)}</dt>
              <dd className="mt-2">{t(p.role, lang)}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-muted">{t(ui.stack, lang)}</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-xs">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          {p.gallery.length > 0 && (
            <div className="mt-12 space-y-8">
              {p.gallery.map((g) => (
                <figure key={g.src}>
                  <img
                    src={g.src}
                    alt={t(g.cap, lang)}
                    loading="lazy"
                    className="w-full rounded-md border border-line bg-white"
                  />
                  <figcaption className="mt-2 font-mono text-xs text-muted">{t(g.cap, lang)}</figcaption>
                </figure>
              ))}
            </div>
          )}

          <a
            href={p.repo}
            target="_blank"
            rel="noreferrer"
            className="mt-12 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm text-paper transition-transform hover:-translate-y-0.5"
          >
            {t(ui.repo, lang)} <ArrowUpRight className="size-4" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

function MetricCell({ m }: { m: Metric }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  const max = m.max ?? 100
  const decimals = m.max === 1 ? 3 : m.value % 1 ? 2 : 0

  useEffect(() => {
    if (!inView) return
    const c = animate(0, m.value, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: setV })
    return () => c.stop()
  }, [inView, m.value])

  return (
    <div ref={ref} className="bg-paper p-4 sm:p-5">
      <div className="font-serif text-3xl tnum md:text-4xl">
        {v.toFixed(decimals)}
        <span className="text-lg text-muted">{m.suffix}</span>
      </div>
      <div className="mt-3 h-[3px] w-full bg-line">
        <div className="h-full bg-hanko" style={{ width: `${(v / max) * 100}%` }} />
      </div>
      <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-muted">{m.label}</div>
    </div>
  )
}

const CM = [
  [360, 11, 29],
  [8, 130, 262],
  [9, 134, 257],
]
const CLS = ['Normal', 'Pneumonia', 'Lung cancer']

function ConfusionMatrix() {
  const { lang } = useApp()
  const [cell, setCell] = useState<[number, number]>([1, 2])
  const [r, c] = cell
  const n = CM[r][c]
  const msg =
    lang === 'id'
      ? `Dari 400 citra yang sebenarnya ${CLS[r]}, ${n} diprediksi sebagai ${CLS[c]}${r === c ? ' — benar.' : '.'}`
      : `Of 400 images that are actually ${CLS[r]}, ${n} were predicted as ${CLS[c]}${r === c ? ' — correct.' : '.'}`

  return (
    <div className="mt-12 rounded-md border border-line p-5 sm:p-7">
      <div className="flex items-baseline justify-between gap-4">
        <h4 className="font-serif text-2xl">Confusion matrix</h4>
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          {lang === 'id' ? 'Pilih sel' : 'Pick a cell'}
        </span>
      </div>
      <div className="mt-6 grid grid-cols-[5.5rem_repeat(3,1fr)] gap-1 text-center font-mono text-[11px] sm:grid-cols-[7rem_repeat(3,1fr)]">
        <span />
        {CLS.map((k) => (
          <span key={k} className="pb-1 text-muted">
            {k}
          </span>
        ))}
        {CM.map((row, i) => (
          <Row key={i} i={i} row={row} cell={cell} setCell={setCell} />
        ))}
      </div>
      <p className="mt-5 min-h-12 text-ink-2" aria-live="polite">
        {msg}
      </p>
      <p className="mt-1 font-mono text-[11px] text-muted">
        {lang === 'id' ? 'Baris = aktual · kolom = prediksi' : 'Rows = actual · columns = predicted'}
      </p>
    </div>
  )
}

function Row({
  i,
  row,
  cell,
  setCell,
}: {
  i: number
  row: number[]
  cell: [number, number]
  setCell: (c: [number, number]) => void
}) {
  return (
    <>
      <span className="flex items-center justify-end pr-2 text-right text-muted">{CLS[i]}</span>
      {row.map((v, j) => {
        const on = cell[0] === i && cell[1] === j
        const a = v / 400
        return (
          <button
            key={j}
            onMouseEnter={() => setCell([i, j])}
            onFocus={() => setCell([i, j])}
            onClick={() => setCell([i, j])}
            aria-pressed={on}
            aria-label={`${CLS[i]} → ${CLS[j]}: ${v}`}
            className={`relative flex aspect-[4/3] min-h-11 items-center justify-center rounded-sm text-sm tnum transition-transform ${
              on ? 'scale-[1.04] ring-2 ring-ink' : ''
            }`}
            style={{
              background: `color-mix(in oklab, ${i === j ? 'var(--ink)' : 'var(--hanko)'} ${Math.round(a * 100)}%, var(--paper-2))`,
              color: a > 0.45 ? 'var(--paper)' : 'var(--ink)',
            }}
          >
            {v}
          </button>
        )
      })}
    </>
  )
}
