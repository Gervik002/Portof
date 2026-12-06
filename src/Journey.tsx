import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { journey, notes, places, skills, t, ui } from './content'
import { useApp } from './lib'
import { Header } from './Work'

// Rough projection of the three cities onto a 300×200 box (lon 120–134, lat 0–36)
const PTS = {
  Manado: { x: ((124.84 - 120) / 14) * 260 + 20, y: 200 - (1.49 / 36) * 180 - 10 },
  Saga: { x: ((130.29 - 120) / 14) * 260 + 20, y: 200 - (33.24 / 36) * 180 - 10 },
  Fukuoka: { x: ((130.44 - 120) / 14) * 260 + 28, y: 200 - (33.67 / 36) * 180 - 16 },
}

export function Journey() {
  const { lang } = useApp()
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const stop = journey[active]
  const place = places[stop.place]
  const P = PTS[stop.place]

  return (
    <section id="journey" className="border-y border-line bg-paper-2">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-8 md:py-36">
        <Header n="03" title={t(ui.journeyTitle, lang)} />
        <p className="-mt-6 mb-14 max-w-xl text-lg text-ink-2">{t(ui.journeyLead, lang)}</p>

        <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-16">
          {/* sticky visual */}
          <div className="md:sticky md:top-24 md:h-[calc(100vh-8rem)] md:max-h-[620px]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-line bg-paper md:aspect-auto md:h-[62%]">
              <AnimatePresence initial={false}>
                <motion.img
                  key={place.img}
                  src={place.img}
                  alt={t(place.cap, lang)}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between bg-gradient-to-t from-black/60 to-transparent p-4 text-white">
                <span className="text-sm">{t(place.cap, lang)}</span>
                <span className="font-mono text-[11px] opacity-80">{place.coord}</span>
              </div>
            </div>

            <div className="mt-4 hidden items-stretch gap-4 md:flex md:h-[34%]">
              <svg viewBox="0 0 300 200" className="h-full w-auto shrink-0 rounded-md border border-line bg-paper" aria-hidden>
                <defs>
                  <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="0.8" fill="var(--line)" />
                  </pattern>
                </defs>
                <rect width="300" height="200" fill="url(#dots)" />
                <path
                  d={`M${PTS.Manado.x},${PTS.Manado.y} C${PTS.Manado.x - 90},${PTS.Manado.y - 80} ${PTS.Saga.x - 140},${PTS.Saga.y + 60} ${PTS.Saga.x},${PTS.Saga.y}`}
                  fill="none"
                  stroke="var(--muted)"
                  strokeDasharray="3 4"
                />
                {(['Manado', 'Saga'] as const).map((k) => (
                  <g key={k}>
                    <circle cx={PTS[k].x} cy={PTS[k].y} r="3.5" fill="var(--ink)" />
                    <text
                      x={PTS[k].x + 8}
                      y={PTS[k].y + (k === 'Saga' ? 14 : 4)}
                      fontSize="10"
                      fontFamily="var(--font-mono)"
                      fill="var(--muted)"
                    >
                      {k}
                    </text>
                  </g>
                ))}
                <motion.circle
                  r="9"
                  fill="none"
                  stroke="var(--hanko)"
                  strokeWidth="2"
                  animate={{ cx: P.x, cy: P.y }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                />
              </svg>
              <div className="flex flex-1 flex-col justify-between rounded-md border border-line bg-paper p-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  {lang === 'id' ? 'Usia' : 'Age'}
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={stop.age}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="font-serif text-5xl tnum"
                  >
                    {stop.age}
                  </motion.span>
                </AnimatePresence>
                <span className="font-jp text-sm text-hanko">{stop.jp ?? ' '}</span>
              </div>
            </div>
          </div>

          {/* stops */}
          <ol className="relative border-l border-line">
            {journey.map((s, i) => (
              <li
                key={i}
                data-i={i}
                ref={(el) => {
                  refs.current[i] = el
                }}
                className="relative py-8 pl-8 md:py-12"
              >
                <span
                  className={`absolute -left-[5px] top-10 size-[9px] rounded-full border transition-colors duration-500 md:top-14 ${
                    i === active ? 'border-hanko bg-hanko' : 'border-muted bg-paper-2'
                  }`}
                />
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted">
                  <span className="tnum">{s.age}</span>
                  <span className="h-px w-6 bg-line" />
                  <span className={i === active ? 'text-hanko' : ''}>{s.place}</span>
                </div>
                <h3
                  className={`mt-3 font-serif text-2xl leading-tight transition-colors duration-500 md:text-3xl ${
                    i === active ? 'text-ink' : 'text-muted'
                  }`}
                >
                  {t(s.title, lang)}
                  {s.jp && <span className="ml-3 font-jp text-base text-muted">{s.jp}</span>}
                </h3>
                <p className="mt-2 max-w-md text-ink-2">{t(s.note, lang)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function Notes() {
  const { lang } = useApp()
  return (
    <section id="notes" className="mx-auto max-w-6xl px-4 py-24 sm:px-8 md:py-36">
      <Header n="04" title={t(ui.notesTitle, lang)} />
      <ul className="border-t border-line">
        {notes.map((n, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-4 border-b border-line py-8 md:grid-cols-[9rem_1fr_14rem] md:gap-10 md:py-10"
          >
            <div className="font-mono text-xs uppercase tracking-wider text-muted">
              <div className="text-hanko">{t(n.kind, lang)}</div>
              <div className="mt-1 tnum">{n.date}</div>
            </div>
            <div>
              <h3 className="font-serif text-2xl leading-snug md:text-[1.7rem]">
                {t(n.title, lang)}
                {n.jp && <span className="ml-3 font-jp text-sm text-muted">{n.jp}</span>}
              </h3>
              <p className="mt-3 max-w-2xl text-ink-2">{t(n.body, lang)}</p>
              {n.link && (
                <a
                  href={n.link}
                  target="_blank"
                  rel="noreferrer"
                  className="link-u mt-4 inline-flex min-h-11 items-center gap-1.5 font-mono text-xs uppercase tracking-wider"
                >
                  {n.link.includes('maps') ? (lang === 'id' ? 'Lihat lokasi' : 'View location') : t(ui.open, lang)}
                  <ArrowUpRight className="size-3.5" />
                </a>
              )}
            </div>
            {n.img ? (
              <figure className="group overflow-hidden rounded-md border border-line">
                <img
                  src={n.img}
                  alt={t(n.title, lang)}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover grayscale transition duration-700 ease-out-quint group-hover:scale-105 group-hover:grayscale-0"
                />
              </figure>
            ) : (
              <span className="hidden md:block" />
            )}
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

export function Skills() {
  const { lang } = useApp()
  return (
    <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-8 md:pb-36">
      <Header n="05" title={t(ui.skillsTitle, lang)} />
      <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
        {skills.map((g) => (
          <div key={g.group.en} className="bg-paper p-6 md:p-8">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{t(g.group, lang)}</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li
                  key={s}
                  className="cursor-default rounded-full border border-line px-3.5 py-1.5 text-sm transition-colors duration-300 hover:border-hanko hover:text-hanko"
                >
                  {s.includes(' / ') ? (lang === 'id' ? s.split(' / ')[0] : s.split(' / ')[1]) : s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
