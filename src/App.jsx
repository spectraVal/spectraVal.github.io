import { useEffect, useRef, useState } from 'react'
import en from './content/en.js'
import id from './content/id.js'
import { person, projectLinks, stacks, skills, workLayout } from './content/shared.js'
import sigapShot from './assets/sigap.png'

const content = { en, id }
const year = new Date().getFullYear()

// Language: ?lang=id in the URL wins, then the saved choice, then English.
function initialLang() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (fromUrl === 'id' || fromUrl === 'en') return fromUrl
  try {
    return localStorage.getItem('lang') === 'id' ? 'id' : 'en'
  } catch {
    return 'en'
  }
}

const display = '[font-stretch:112%] tracking-[-0.02em]'
const container = 'mx-auto max-w-6xl px-5 sm:px-8'
const sectionPad = 'py-16 sm:py-24 lg:py-12'
const label = 'mb-6 text-[15px] font-bold'
// Desktop: each section fills at least one screen with its content centered. Phones keep natural height.
const screen = 'lg:flex lg:min-h-svh lg:flex-col lg:justify-center'

const btnBase = 'inline-flex min-h-12 items-center rounded-full border-2 px-6 font-bold active:translate-y-px'
const btn = {
  primary: `${btnBase} border-second bg-loud text-second hover:bg-second hover:text-main`,
  secondary: `${btnBase} border-second text-second hover:bg-second hover:text-main`,
  primaryOnDark: `${btnBase} border-loud bg-loud text-second hover:border-main hover:bg-main`,
}

function LangSwitch({ lang, t, onSwitch, className = '' }) {
  return (
    <ul aria-label={t.langLabel} className={`-mx-2 flex items-center ${className}`}>
      {['en', 'id'].map((code) => (
        <li key={code}>
          <a
            href={code === 'id' ? '?lang=id' : '?lang=en'}
            hrefLang={code}
            lang={code}
            aria-current={lang === code ? 'true' : undefined}
            onClick={(e) => onSwitch(code, e)}
            className={`inline-flex min-h-11 items-center px-2 font-bold uppercase hover:underline ${
              lang === code ? 'text-link' : 'text-muted'
            }`}
          >
            {code}
          </a>
        </li>
      ))}
    </ul>
  )
}

function Header({ lang, t, onSwitch, headerRef, hidden, atTop, onReveal, onJump, base }) {
  const items = ['about', 'story', 'work', 'skills', 'contact']
  return (
    // Sticky: slides up out of view while scrolling down, back in on scroll up or when it takes keyboard focus.
    // Transparent over the aurora at the very top; once scrolled, solid with a soft shadow that lifts it above the content.
    <header
      ref={headerRef}
      onFocus={onReveal}
      className={`sticky top-0 z-50 transition-transform duration-300 motion-reduce:transition-none ${
        hidden ? '-translate-y-full' : ''
      } ${atTop ? '' : 'bg-main shadow-[0_2px_12px_rgb(20_36_48/0.14)]'}`}
    >
      {/* Below md: a 2-row grid (name and language on top, nav underneath). From md up: one row. */}
      <div
        className={`${container} grid grid-cols-[1fr_auto] items-center gap-x-3 py-3 md:flex md:flex-wrap md:gap-x-5 md:gap-y-1 md:py-4`}
      >
        <a
          href={`${base}#top`}
          className={`${display} col-start-1 row-start-1 min-h-11 content-center text-base font-extrabold md:text-lg`}
        >
          {person.name}
        </a>
        <nav aria-label={t.nav.label} className="col-span-2 row-start-2 md:ml-auto">
          <ul className="flex flex-wrap justify-between gap-x-2 text-[15px] sm:justify-start sm:gap-x-6 md:gap-x-5 md:text-base">
            {items.map((key) => (
              <li key={key}>
                <a
                  href={`${base}#${key}`}
                  onClick={onJump}
                  className="inline-flex min-h-11 items-center hover:underline"
                >
                  {t.nav[key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <LangSwitch lang={lang} t={t} onSwitch={onSwitch} className="col-start-2 row-start-1" />
      </div>
    </header>
  )
}

function Hero({ t }) {
  return (
    <section id="top" className="flex min-h-[calc(100svh-var(--header-h,5rem))] flex-col justify-center">
      <div className={`${container} w-full py-12`}>
        <h1 className={`${display} max-w-[15em] text-[clamp(2.25rem,5.6vw,4.5rem)] font-extrabold leading-[1.02]`}>
          {t.hero.statement}
        </h1>
        <p className="mt-6 max-w-[40rem] text-xl font-semibold leading-snug">{t.hero.now}</p>
        <p className="mt-4 max-w-[40rem] text-lg leading-relaxed text-muted">{t.hero.who}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${person.email}`} className={btn.primary}>
            {t.hero.emailCta}
          </a>
          <a href="#story" className={btn.secondary}>
            {t.hero.storyCta}
          </a>
        </div>
      </div>
    </section>
  )
}

function About({ t }) {
  return (
    <section id="about" aria-labelledby="about-title" className={`${container} ${sectionPad} ${screen}`}>
      <h2 id="about-title" className={`${label} text-muted`}>
        {t.about.title}
      </h2>
      <p className="max-w-[42rem] text-xl leading-relaxed">{t.about.lead}</p>
      <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-14">
        {t.about.tracks.map((track) => (
          <div key={track.title}>
            <h3 className={`${display} text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold`}>{track.title}</h3>
            <p className="mt-3 max-w-[34rem] leading-relaxed">{track.text}</p>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 text-muted">
              {t.about.seeLabel}
              {track.see.map((key, i) => (
                <span key={key} className="inline-flex items-center">
                  <a
                    href={`#work-${key}`}
                    className="text-link inline-flex min-h-11 items-center font-bold text-second"
                  >
                    {t.work.projects[key].name}
                  </a>
                  {i < track.see.length - 1 && ','}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Story({ t }) {
  return (
    // Dark blocks get rounded corners (DESIGN.md: section edges), echoing the timeline's curved turns.
    <section
      id="story"
      aria-labelledby="story-title"
      className={`rounded-[28px] bg-second text-main sm:rounded-[40px] ${screen}`}
    >
      <div className={`${container} ${sectionPad} w-full`}>
        <h2 id="story-title" className={`${label} text-muted-dark`}>
          {t.story.title}
        </h2>
        <ol className="lg:hidden">
          {t.story.items.map((item) => (
            <li
              key={item.title}
              className={`grid grid-cols-[28px_minmax(0,1fr)] gap-x-4 sm:grid-cols-[9rem_28px_minmax(0,1fr)] sm:gap-x-5 ${
                item.major ? 'tl-major' : ''
              }`}
            >
              <p className="col-start-2 pb-1 font-bold tabular-nums sm:col-start-1 sm:row-start-1 sm:pt-0.5 sm:text-right">
                {item.date}
              </p>
              <div aria-hidden="true" className="tl-rail relative col-start-1 row-span-2 row-start-1 sm:col-start-2" />
              <div className="col-start-2 pb-10 sm:col-start-3 sm:row-start-1">
                <h3
                  className={
                    item.major
                      ? `${display} text-[clamp(1.6rem,3.4vw,2.5rem)] font-black leading-tight`
                      : 'text-xl font-bold'
                  }
                >
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-[42rem] leading-relaxed text-muted-dark">{item.text}</p>
                {item.link && (
                  <p className="mt-1">
                    <a
                      href={`#work-${item.link.project}`}
                      className="text-link inline-flex min-h-11 items-center font-bold"
                    >
                      {item.link.label}
                    </a>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
        <Serpentine items={t.story.items} />
      </div>
    </section>
  )
}

// Desktop timeline: rows of three that snake left to right, turn down, run right to left,
// and end with a tail pointing down. Dates sit on a dashed line; major entries use the loud color.
const PER_ROW = 4
const ROW_GAP = 40
function Serpentine({ items }) {
  const rows = []
  for (let i = 0; i < items.length; i += PER_ROW) rows.push(items.slice(i, i + PER_ROW))
  const line = 'absolute border-dashed border-muted-dark'
  return (
    <div className="hidden lg:block">
      {rows.map((row, r) => {
        const rtl = r % 2 === 1
        const last = r === rows.length - 1
        const end = rtl ? 'left' : 'right'
        return (
          <div key={r} className="relative" style={{ marginBottom: last ? 40 : ROW_GAP }}>
            <div
              aria-hidden="true"
              className={`${line} top-5 border-t-2`}
              style={{ left: r === 0 ? 0 : 40, right: 40 }}
            />
            {last ? (
              <div
                aria-hidden="true"
                className={`${line} top-5 h-14 w-10 border-t-2 ${rtl ? 'border-l-2 rounded-tl-[28px]' : 'border-r-2 rounded-tr-[28px]'}`}
                style={{ [end]: 0 }}
              >
                <svg
                  viewBox="0 0 16 10"
                  className="absolute -bottom-2.5 h-2.5 w-4 fill-muted-dark"
                  style={{ [end]: -9 }}
                >
                  <path d="M0 0h16L8 10z" />
                </svg>
              </div>
            ) : (
              <div
                aria-hidden="true"
                className={`${line} top-5 w-10 border-y-2 ${rtl ? 'border-l-2 rounded-l-[28px]' : 'border-r-2 rounded-r-[28px]'}`}
                style={{ [end]: 0, bottom: -(ROW_GAP + 20) }}
              />
            )}
            <ol start={r * PER_ROW + 1} className={`relative flex px-10 ${rtl ? 'flex-row-reverse' : ''}`}>
              {row.map((item) => (
                <li key={item.title} className="w-1/4 pr-6">
                  <p
                    className={`inline-flex h-10 items-center rounded-full border-2 px-4 font-bold tabular-nums ${
                      item.major ? 'border-loud bg-loud text-second' : 'border-muted-dark bg-second text-main'
                    }`}
                  >
                    {item.date}
                  </p>
                  <h3
                    className={`mt-4 ${
                      item.major ? `${display} text-[1.375rem] font-black leading-tight` : 'text-xl font-bold'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-muted-dark">{item.text}</p>
                  {item.link && (
                    <a
                      href={`#work-${item.link.project}`}
                      className="text-link inline-flex min-h-11 items-center font-bold"
                    >
                      {item.link.label}
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </div>
        )
      })}
    </div>
  )
}

function Points({ items }) {
  if (!items?.length) return null
  return (
    <ul className="mt-4 list-disc space-y-1.5 pl-5 leading-relaxed">
      {items.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  )
}

function Stack({ items }) {
  return items ? <p className="mt-4 text-muted">{items.join(', ')}</p> : null
}

function Work({ t, lang }) {
  const { sigap } = t.work.projects
  return (
    <section id="work" aria-labelledby="work-title" className={container}>
      <div className={`${sectionPad} ${screen}`}>
        <h2 id="work-title" className={`${label} text-muted`}>
          {t.work.title}
        </h2>

        <article id="work-sigap" className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
          <img
            src={sigapShot}
            alt={t.work.screenshotAlt}
            width="1440"
            height="900"
            loading="lazy"
            className="h-auto w-full border-2 border-second"
          />
          <div>
            <h3 className={`${display} text-[clamp(2.4rem,5vw,3.8rem)] font-black leading-none`}>{sigap.name}</h3>
            <p className="mt-2 font-bold">{sigap.role}</p>
            <p className="mt-4 leading-relaxed">{sigap.description}</p>
            <Points items={sigap.points} />
            <Stack items={stacks.sigap} />
            <p className="mt-3 flex flex-wrap gap-x-6">
              <a
                href={projectLinks.sigap.repo}
                className="text-link inline-flex min-h-11 items-center font-bold"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.work.repoLabel}
              </a>
              <a
                href={projectLinks.sigap.demo}
                className="text-link inline-flex min-h-11 items-center font-bold"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.work.demoLabel}
              </a>
            </p>
          </div>
        </article>
      </div>

      <div className={`border-t-2 border-second ${sectionPad} ${screen}`}>
        <div className="grid gap-12 md:grid-cols-2">
          {workLayout.selected.map((key) => (
            <SelectedProject key={key} t={t} id={key} />
          ))}
        </div>
        <h3 className={`${label} mt-14 text-muted`}>{t.work.moreTitle}</h3>
        <div className="border-b border-muted">
          {workLayout.more.map((key) => (
            <ProjectRow key={key} t={t} id={key} />
          ))}
          <p className="border-t border-muted py-2">
            <a
              href={`/projects/${lang === 'id' ? '?lang=id' : ''}`}
              className="text-link inline-flex min-h-11 items-center font-bold"
            >
              {t.work.seeAll}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

function Status({ text }) {
  return text ? <span className="border-2 border-second bg-loud px-2 py-0.5 text-sm">{text}</span> : null
}

// Repository and demo links when the project has public ones, otherwise the note (internal, private).
function ProjectLinks({ t, id, note }) {
  const links = projectLinks[id]
  if (!links) return note ? <p className="mt-3 text-muted">{note}</p> : null
  return (
    <p className="mt-3 flex flex-wrap gap-x-6">
      {[
        [links.repo, t.work.repoLabel],
        [links.demo, t.work.demoLabel],
      ]
        .filter(([href]) => href)
        .map(([href, text]) => (
          <a
            key={href}
            href={href}
            className="text-link inline-flex min-h-11 items-center font-bold"
            target="_blank"
            rel="noopener noreferrer"
          >
            {text}
          </a>
        ))}
    </p>
  )
}

function SelectedProject({ t, id }) {
  const p = t.work.projects[id]
  return (
    <article id={`work-${id}`}>
      <h3 className={`${display} text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold`}>{p.name}</h3>
      <p className="mt-2 flex flex-wrap items-center gap-3 font-bold">
        {p.role}
        <Status text={p.status} />
      </p>
      <p className="mt-4 leading-relaxed">{p.description}</p>
      <Points items={p.points} />
      <Stack items={stacks[id]} />
      <ProjectLinks t={t} id={id} note={p.note} />
    </article>
  )
}

// One line per project; the details open in place (native <details>, so keyboard and screen readers work as is).
function ProjectRow({ t, id }) {
  const p = t.work.projects[id]
  return (
    <details id={`work-${id}`} className="group border-t border-muted">
      <summary className="group/row flex min-h-11 cursor-pointer list-none flex-wrap items-baseline gap-x-6 gap-y-1 py-4 md:grid md:grid-cols-[10rem_15rem_minmax(0,1fr)_auto] [&::-webkit-details-marker]:hidden">
        <span className="min-w-36 font-bold tabular-nums">{p.period}</span>
        <span className="font-extrabold group-hover/row:underline">{p.name}</span>
        <span className="flex-[1_1_16rem] text-muted">{p.summary}</span>
        <span aria-hidden="true" className="ml-auto font-bold whitespace-nowrap">
          <span className="group-open:hidden">+ {t.work.openLabel}</span>
          <span className="hidden group-open:inline">&minus; {t.work.closeLabel}</span>
        </span>
      </summary>
      <div className="max-w-2xl pb-6">
        <p className="flex flex-wrap items-center gap-3 font-bold">
          {p.role}
          <Status text={p.status} />
        </p>
        <p className="mt-3 leading-relaxed">{p.description}</p>
        <Points items={p.points} />
        <Stack items={stacks[id]} />
        <ProjectLinks t={t} id={id} note={p.note} />
      </div>
    </details>
  )
}

function Skills({ t }) {
  return (
    // The divider spans the content width, like the one inside Work, not the full screen.
    <section id="skills" aria-labelledby="skills-title" className={container}>
      <div className={`border-t-2 border-second ${sectionPad} ${screen}`}>
        <h2 id="skills-title" className={`${label} text-muted`}>
          {t.skills.title}
        </h2>
        <dl className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map(({ key, items }) => (
            <div key={key}>
              <dt className="font-bold">{t.skills.areas[key]}</dt>
              <dd className="mt-1 leading-relaxed">{items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Credentials({ t }) {
  const c = t.credentials
  return (
    <section aria-labelledby="edu-title" className={container}>
      <div
        className={`grid gap-12 border-t-2 border-second ${sectionPad} md:grid-cols-[1fr_2fr] lg:min-h-svh lg:content-center`}
      >
        <div>
          <h2 id="edu-title" className={`${label} text-muted`}>
            {c.educationTitle}
          </h2>
          <p className="text-xl font-bold">{c.school}</p>
          <p className="mt-1 text-muted">{c.degree}</p>
        </div>
        <div>
          <h2 className={`${label} text-muted`}>{c.certsTitle}</h2>
          <ul>
            {c.certs.map((cert) => (
              <li
                key={cert.name}
                className="grid gap-x-6 gap-y-1 border-t border-muted py-4 sm:grid-cols-[minmax(0,1fr)_auto]"
              >
                <div>
                  <p className="font-bold">{cert.name}</p>
                  <p className="mt-0.5 text-muted">{cert.issuer}</p>
                </div>
                {cert.period && <p className="text-muted sm:text-right">{cert.period}</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Contact({ t }) {
  return (
    // Top corners only: the dark footer follows Contact.
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={`aurora-dark rounded-t-[28px] text-main sm:rounded-t-[40px] ${screen}`}
    >
      <div className={`${container} ${sectionPad} w-full`}>
        <h2 id="contact-title" className={`${label} text-muted-dark`}>
          {t.contact.title}
        </h2>
        <p className="max-w-[34rem] text-lg leading-relaxed">{t.contact.lead}</p>
        <a
          href={`mailto:${person.email}`}
          className={`${display} text-link mt-4 inline-block text-[clamp(1.5rem,4.4vw,3.4rem)] font-black [overflow-wrap:anywhere]`}
        >
          {person.email}
        </a>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={`mailto:${person.email}`} className={btn.primaryOnDark}>
            {t.contact.emailCta}
          </a>
          <ul className="flex flex-wrap gap-x-6">
            {person.links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="text-link inline-flex min-h-11 items-center font-bold"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

// Language, header behaviour, meta tags and footer, shared by the home page and the projects page.
function Shell({ page, children }) {
  const [lang, setLang] = useState(initialLang)
  const t = content[lang]
  const headerRef = useRef(null)

  // The hero fills the first screen minus the header, whose height changes as the nav wraps.
  useEffect(() => {
    const el = headerRef.current
    const ro = new ResizeObserver(() =>
      document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`),
    )
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const [headerHidden, setHeaderHidden] = useState(false)
  const [atTop, setAtTop] = useState(true)
  // After a nav click the header stays out of the way until the jump is over (scrollend), so it never covers the
  // section title. The time limit is a fallback for browsers without scrollend.
  const holdUntil = useRef(0)

  useEffect(() => {
    let last = window.scrollY
    let frame = 0
    function update() {
      frame = 0
      const y = window.scrollY
      setAtTop(y < 8)
      if (Date.now() < holdUntil.current) {
        last = y
        return
      }
      if (Math.abs(y - last) < 6) return
      setHeaderHidden(y > last && y > headerRef.current.offsetHeight)
      last = y
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    function onScrollEnd() {
      if (!holdUntil.current) return
      holdUntil.current = 0
      last = window.scrollY
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('scrollend', onScrollEnd)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('scrollend', onScrollEnd)
      cancelAnimationFrame(frame)
    }
  }, [])

  function jumpFromNav() {
    holdUntil.current = Date.now() + 3000
    setHeaderHidden(true)
  }

  useEffect(() => {
    document.documentElement.lang = lang
    const meta = page === 'projects' ? t.projectsPage.meta : t.meta
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [lang, t, page])

  function switchLang(next, e) {
    e.preventDefault()
    setLang(next)
    try {
      localStorage.setItem('lang', next)
    } catch {
      // Storage can be blocked; the URL still carries the choice.
    }
    const url = new URL(window.location.href)
    if (next === 'id') url.searchParams.set('lang', 'id')
    else url.searchParams.delete('lang')
    window.history.replaceState(null, '', url)
  }

  return (
    <div className="aurora-top">
      <Header
        lang={lang}
        t={t}
        onSwitch={switchLang}
        headerRef={headerRef}
        hidden={headerHidden}
        atTop={atTop}
        onReveal={() => setHeaderHidden(false)}
        onJump={page === 'home' ? jumpFromNav : undefined}
        base={page === 'home' ? '' : '/'}
      />
      {children(t, lang)}
      <footer className="bg-second text-muted-dark">
        <p className={`${container} border-t border-muted py-6 text-sm`}>
          © {year} {person.name}
        </p>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <Shell page="home">
      {(t, lang) => (
        <main>
          <Hero t={t} />
          <About t={t} />
          <Story t={t} />
          <Work t={t} lang={lang} />
          <Skills t={t} />
          <Credentials t={t} />
          <Contact t={t} />
        </main>
      )}
    </Shell>
  )
}

export function ProjectsPage() {
  return (
    <Shell page="projects">
      {(t) => (
        <main className={`${container} py-16 sm:py-24`}>
          <h1 className={`${display} text-[clamp(2.25rem,5vw,3.5rem)] leading-tight font-extrabold`}>
            {t.projectsPage.title}
          </h1>
          {workLayout.groups.map((g) => (
            <section key={g.key} aria-labelledby={`group-${g.key}`} className="mt-14">
              <h2 id={`group-${g.key}`} className={`${label} text-muted`}>
                {t.work.groups[g.key]}
              </h2>
              <div className="border-b border-muted">
                {g.items.map((key) => (
                  <ProjectRow key={key} t={t} id={key} />
                ))}
              </div>
            </section>
          ))}
        </main>
      )}
    </Shell>
  )
}
