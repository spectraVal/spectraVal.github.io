import { profile, skills, projects } from './data/profile.js'

const year = new Date().getFullYear()

const responseHeaders = [
  ['Server', profile.name],
  ['X-Role', profile.role],
  ['X-Focus', profile.focus.join('; ')],
  ['X-Currently-Building', projects[0]?.name ?? 'Something new'],
  ['Content-Security-Policy', "default-src 'self'"],
  ['Contact', profile.email],
]

function ResponsePanel() {
  return (
    <figure
      className="rounded-lg border border-ink/15 bg-white/70 p-5 font-mono text-[13px] leading-relaxed shadow-[0_1px_0_var(--color-line)] sm:p-6"
      aria-label="Profile summary written as an HTTP response"
    >
      <p className="response-line text-pass font-semibold">HTTP/1.1 200 OK</p>
      <dl className="mt-2 space-y-1">
        {responseHeaders.map(([key, value], i) => (
          <div
            key={key}
            className="response-line break-words"
            style={{ animationDelay: `${120 + i * 90}ms` }}
          >
            <dt className="inline text-signal">{key}:</dt>{' '}
            <dd className="inline">{value}</dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}

function Section({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-14 sm:py-20">
      <div className="grid gap-8 md:grid-cols-[14rem_1fr]">
        <h2 id={`${id}-title`} className="font-display text-2xl font-semibold tracking-tight">
          {title}
        </h2>
        <div>{children}</div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4 py-6">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight">
          Rival Maulana
        </a>
        <nav aria-label="Main">
          <ul className="flex gap-6 text-sm text-muted">
            <li><a className="hover:text-ink" href="#skills">Skills</a></li>
            <li><a className="hover:text-ink" href="#projects">Projects</a></li>
            <li><a className="hover:text-ink" href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className="grid items-center gap-10 pb-16 pt-10 sm:pt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pb-24">
          <div>
            <h1 className="font-display text-[clamp(2.75rem,7vw,5.25rem)] font-bold leading-[0.95] tracking-[-0.035em]">
              {profile.name}
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted">
              {profile.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="rounded-md bg-ink px-5 py-3 text-sm font-semibold text-paper hover:bg-signal"
              >
                Email me
              </a>
              <a
                href="https://github.com/spectraVal"
                className="rounded-md border border-ink/25 px-5 py-3 text-sm font-semibold hover:border-ink"
              >
                View GitHub
              </a>
            </div>
          </div>
          <ResponsePanel />
        </section>

        <Section id="skills" title="Skills">
          <dl className="divide-y divide-line">
            {skills.map(({ area, items }) => (
              <div key={area} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[15rem_1fr] sm:gap-6">
                <dt className="text-sm font-semibold text-muted">{area}</dt>
                <dd className="text-[17px]">{items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="projects" title="Projects">
          <ul className="space-y-8">
            {projects.map((p) => (
              <li key={p.name} className="max-w-[38rem]">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-display text-xl font-semibold">
                    <a href={p.href} className="underline decoration-line decoration-2 underline-offset-4 hover:decoration-signal">
                      {p.name}
                    </a>
                  </h3>
                  {p.status && <span className="text-sm text-pass">{p.status}</span>}
                </div>
                <p className="mt-2 leading-relaxed text-muted">{p.description}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact">
          <p className="max-w-[34rem] leading-relaxed text-muted">
            The quickest way to reach me is by email.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 inline-block break-all font-display text-[clamp(1.4rem,3.6vw,2.4rem)] font-semibold tracking-tight underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-signal"
          >
            {profile.email}
          </a>
          <ul className="mt-8 flex flex-wrap gap-6 text-sm">
            {profile.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-muted hover:text-ink" rel="noopener noreferrer" target="_blank">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="border-t border-line py-8 text-sm text-muted">
        © {year} {profile.name}
      </footer>
    </div>
  )
}
