import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight, Check, Copy, Moon, Sun } from 'lucide-react'
import { credits, langs, person, t, ui } from './content'
import { prefersReducedMotion, useApp, useClock } from './lib'
import { Header, Work } from './Work'
import { Journey, Notes, Skills } from './Journey'

export default function App() {
  useEffect(() => {
    if (prefersReducedMotion()) return
    const lenis = new Lenis({ duration: 1.1, anchors: { offset: -64 } })
    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    const stop = () => lenis.stop()
    const start = () => lenis.start()
    window.addEventListener('lenis:stop', stop)
    window.addEventListener('lenis:start', start)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('lenis:stop', stop)
      window.removeEventListener('lenis:start', start)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="grain min-h-screen overflow-x-clip">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <Journey />
        <Notes />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

function Nav() {
  const { lang, setLang, dark, toggleDark } = useApp()
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  useEffect(() => scrollY.on('change', (v) => setSolid(v > 40)), [scrollY])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-[background-color,border-color] duration-500 ${
        solid ? 'border-b border-line bg-paper/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-serif text-lg">
          <span className="grid size-7 place-items-center rounded-[5px] bg-hanko font-serif text-sm italic text-paper">N</span>
          <span className="hidden sm:inline">Nathanael Kawengian</span>
        </a>
        <div className="flex items-center gap-1 sm:gap-6">
          <ul className="hidden items-center gap-6 text-sm md:flex">
            {(['work', 'journey', 'notes', 'contact'] as const).map((k) => (
              <li key={k}>
                <a href={`#${k}`} className="link-u text-ink-2 hover:text-ink">
                  {t(ui.nav[k], lang)}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex rounded-full border border-line p-0.5 font-mono text-[11px]" role="group" aria-label="Language">
            {(['id', 'en'] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`min-h-9 min-w-10 rounded-full px-2.5 uppercase transition-colors ${
                  lang === l ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <button
            onClick={toggleDark}
            aria-label={dark ? 'Light mode' : 'Dark mode'}
            className="grid size-10 place-items-center rounded-full text-ink-2 transition-colors hover:text-ink"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={dark ? 'm' : 's'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>
    </header>
  )
}

const GREET = ['Halo', 'Hello', 'こんにちは']

function Hero() {
  const { lang } = useApp()
  const manado = useClock('Asia/Makassar')
  const saga = useClock('Asia/Tokyo')
  const [g, setG] = useState(0)
  const { scrollYProgress } = useScroll()
  const rot = useTransform(scrollYProgress, [0, 1], [0, 540])
  const imgY = useTransform(scrollYProgress, [0, 0.25], [0, 60])

  useEffect(() => {
    const id = setInterval(() => setG((v) => (v + 1) % GREET.length), 2600)
    return () => clearInterval(id)
  }, [])

  const rise = (d: number) => ({
    initial: { y: '105%' },
    animate: { y: 0 },
    transition: { duration: 1.1, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="top" className="relative mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-8 md:pb-28 md:pt-36">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="mb-10 flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-xs text-muted md:mb-14"
      >
        <span className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-hanko opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-hanko" />
          </span>
          <span className="inline-grid">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={g}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className={g === 2 ? 'font-jp' : ''}
              >
                {GREET[g]}
              </motion.span>
            </AnimatePresence>
          </span>
        </span>
        <span className="tnum">MANADO {manado} WITA</span>
        <span className="tnum">SAGA {saga} JST</span>
      </motion.div>

      <div className="grid items-end gap-10 md:grid-cols-[1fr_auto] md:gap-14">
        <div className="relative">
          <h1 className="font-serif text-[clamp(3.2rem,11vw,9.5rem)] leading-[0.88] tracking-[-0.035em]">
            <span className="block -mt-[0.12em] -mb-[0.22em] overflow-hidden pt-[0.12em] pb-[0.22em]">
              <motion.span className="block" {...rise(0.05)}>
                Gervic
              </motion.span>
            </span>
            <span className="block -mt-[0.12em] -mb-[0.22em] overflow-hidden pt-[0.12em] pb-[0.22em]">
              <motion.span className="block italic text-hanko" {...rise(0.15)}>
                Nathanael
              </motion.span>
            </span>
            <span className="block -mt-[0.12em] -mb-[0.22em] overflow-hidden pt-[0.12em] pb-[0.22em]">
              <motion.span className="block" {...rise(0.25)}>
                Kawengian
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid gap-6 md:grid-cols-[auto_1fr] md:gap-10"
          >
            <p className="font-mono text-xs uppercase leading-relaxed tracking-wider text-muted md:max-w-[14rem]">
              {t(ui.role, lang)}
            </p>
            <div>
              <p className="max-w-xl font-serif text-xl leading-snug text-ink-2 md:text-2xl">{t(ui.heroLead, lang)}</p>
              <p className="mt-4 text-sm text-muted">{t(ui.heroAff, lang)}</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
          transition={{ delay: 0.35, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-[min(70vw,300px)] md:mx-0 md:w-[280px]"
        >
          <motion.div style={{ y: imgY }} className="group relative">
            <div className="overflow-hidden rounded-md border border-line bg-[#f4f4f2]">
              <img
                src="img/profile.webp"
                alt="Gervic Nathanael Kawengian"
                width={588}
                height={791}
                className="aspect-[3/4] w-full object-cover object-top grayscale-[35%] transition duration-700 ease-out-quint group-hover:scale-[1.03] group-hover:grayscale-0"
              />
            </div>
            <p
              className="absolute -right-8 top-2 hidden font-jp text-xs tracking-[0.3em] text-muted md:block"
              style={{ writingMode: 'vertical-rl' }}
            >
              {person.kana}
            </p>
            <motion.div style={{ rotate: rot }} className="absolute -bottom-7 -left-7 size-24" aria-hidden>
              <Stamp />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="mt-16 inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-ink md:mt-20"
      >
        <ArrowDown className="size-3.5 animate-bounce" /> {t(ui.scroll, lang)}
      </a>
    </section>
  )
}

function Stamp() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <defs>
        <path id="c" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
      </defs>
      <circle cx="50" cy="50" r="48" fill="var(--hanko)" />
      <circle cx="50" cy="50" r="44" fill="none" stroke="var(--paper)" strokeWidth="1" />
      <text fontSize="8.4" fontFamily="var(--font-mono)" letterSpacing="2.2" fill="var(--paper)">
        <textPath href="#c">MANADO · SAGA · MACHINE LEARNING · </textPath>
      </text>
      <text x="50" y="58" textAnchor="middle" fontSize="22" fontFamily="var(--font-jp)" fontWeight="600" fill="var(--paper)">
        ナサ
      </text>
    </svg>
  )
}

function About() {
  const { lang } = useApp()
  return (
    <section id="about" className="mx-auto max-w-6xl border-t border-line px-4 py-24 sm:px-8 md:py-36">
      <Header n="01" title={t(ui.aboutTitle, lang)} />
      <div className="grid gap-14 md:grid-cols-[1.4fr_1fr] md:gap-20">
        <div className="space-y-6">
          {ui.about.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={i === 0 ? 'font-serif text-2xl leading-snug md:text-[1.9rem]' : 'text-lg leading-relaxed text-ink-2'}
            >
              {t(p, lang)}
            </motion.p>
          ))}
        </div>

        <aside className="space-y-10">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{t(ui.languages, lang)}</h3>
            <ul className="mt-5 space-y-5">
              {langs.map((l) => (
                <li key={l.name.en}>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-xl">
                      {t(l.name, lang)} {l.jp && <span className="ml-1 font-jp text-sm text-muted">{l.jp}</span>}
                    </span>
                    <span className="font-mono text-[11px] text-muted">{t(l.level, lang)}</span>
                  </div>
                  <div className="mt-2 h-[3px] bg-line">
                    <motion.div
                      className="h-full origin-left bg-ink"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: l.v }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-md border border-line p-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-hanko">
              <span className="size-1.5 rounded-full bg-hanko" /> {t(ui.now, lang)}
            </div>
            <p className="mt-3 text-ink-2">{t(ui.nowText, lang)}</p>
          </div>
        </aside>
      </div>
    </section>
  )
}

function Contact() {
  const { lang } = useApp()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${person.email}`
    }
  }
  const links = [
    { k: 'GitHub', v: 'Gervik002', href: person.github },
    { k: 'LinkedIn', v: 'Gervic K.', href: person.linkedin },
    { k: 'Instagram', v: person.igHandle, href: person.instagram },
    { k: 'WhatsApp', v: '+62 812 4447 6514', href: `https://wa.me/${person.whatsapp}` },
  ]
  return (
    <section id="contact" className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-8 md:py-36">
        <p className="font-mono text-xs text-hanko">06</p>
        <h2 className="mt-4 font-serif text-[clamp(3rem,10vw,8rem)] leading-[0.9] tracking-[-0.03em]">
          {t(ui.contactTitle, lang)}
        </h2>
        <p className="mt-8 max-w-xl text-lg text-paper/70">{t(ui.contactLead, lang)}</p>

        <div className="mt-14 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${person.email}`}
            className="link-u break-all font-serif text-2xl italic sm:text-4xl md:text-5xl"
          >
            {person.email}
          </a>
          <button
            onClick={copy}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/25 px-4 font-mono text-xs uppercase tracking-wider transition-colors hover:border-paper"
            aria-live="polite"
          >
            {copied ? <Check className="size-3.5 text-hanko" /> : <Copy className="size-3.5" />}
            {copied ? t(ui.copied, lang) : t(ui.copy, lang)}
          </button>
        </div>

        <ul className="mt-16 grid border-t border-paper/15 sm:grid-cols-2">
          {links.map((l) => (
            <li key={l.k} className="border-b border-paper/15 sm:odd:border-r sm:odd:pr-8 sm:even:pl-8">
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="group flex min-h-16 items-center justify-between py-5"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-paper/50">{l.k}</span>
                <span className="flex items-center gap-2 text-lg">
                  {l.v}
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-hanko" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Footer() {
  const { lang } = useApp()
  return (
    <footer className="bg-ink text-paper/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-paper/15 px-4 py-10 font-mono text-[11px] sm:px-8 md:flex-row md:justify-between">
        <div>
          <p>© {new Date().getFullYear()} Gervic Nathanael Kawengian</p>
          <p className="mt-1">{t(ui.basedIn, lang)}</p>
        </div>
        <div className="md:text-right">
          <p className="uppercase tracking-wider">{t(ui.credits, lang)}</p>
          {credits.map((c) => (
            <p key={c.url} className="mt-1">
              <a href={c.url} target="_blank" rel="noreferrer" className="link-u hover:text-paper">
                {c.what}
              </a>{' '}
              — {c.who}, {c.lic}
            </p>
          ))}
        </div>
      </div>
    </footer>
  )
}
