import React, { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { installUiSounds, sound as ui } from './sound'
import { about, certificates, education, profile, projects, skills, type Project } from './data'

/* ---------- small inline icons ---------- */
const Icon = {
  download: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16" /></svg>
  ),
  arrow: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
  ),
  copy: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a1 1 0 0 1 1-1h10" /></svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
  ),
  cap: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5" /></svg>
  ),
  doc: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6" /></svg>
  ),
  terminal: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 7 5 5-5 5M12 17h7" /></svg>
  ),
  soundOn: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" /></svg>
  ),
  soundOff: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM17 10l4 4m0-4-4 4" /></svg>
  ),
  sun: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
  ),
  moon: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5" /></svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>
  ),
  menu: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
  ),
  down: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14m0 0-6-6m6 6 6-6" /></svg>
  ),
}

/* ---------- sections ---------- */
const NAV_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
]

function readStored(key: string) {
  try { return localStorage.getItem(key) } catch { return null }
}
function store(key: string, value: string) {
  try { localStorage.setItem(key, value) } catch { /* storage blocked */ }
}

function Logo() {
  return (
    <svg className="logo" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M6 26V6h5l10 13V6h5v20h-5L11 13v13z" />
    </svg>
  )
}

function Nav() {
  const [sound, setSound] = useState(() => readStored('sound') === 'on')
  const [light, setLight] = useState(() => readStored('theme') === 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark'
    store('theme', light ? 'light' : 'dark')
  }, [light])

  useEffect(() => {
    ui.setEnabled(sound)
    store('sound', sound ? 'on' : 'off')
  }, [sound])

  const toggleSound = () => setSound((v) => !v)

  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className="nav">
      <div className="nav__inner">
        <a href="#top" className="nav__logo" aria-label={`${profile.firstName} ${profile.lastName}, back to top`}>
          <Logo />
        </a>
        <nav aria-label="Main" className="nav__links">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <div className="nav__tools">
          <button
            type="button"
            className="circle-btn"
            onClick={toggleSound}
            aria-pressed={sound}
            aria-label={sound ? 'Turn menu sounds off' : 'Turn menu sounds on'}
            title={sound ? 'Sound on' : 'Sound off'}
          >
            {sound ? Icon.soundOn : Icon.soundOff}
          </button>
          <button
            type="button"
            className="circle-btn"
            onClick={() => setLight((v) => !v)}
            aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}
            title={light ? 'Dark mode' : 'Light mode'}
          >
            {light ? Icon.moon : Icon.sun}
          </button>
          <a className="circle-btn nav__github" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            {Icon.github}
          </a>
          <button
            type="button"
            className="circle-btn nav__burger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? Icon.close : Icon.menu}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" className={`mobile-menu${menuOpen ? ' is-open' : ''}`} aria-label="Mobile">
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>{l.label}</a>
        ))}
        <a href={profile.github} target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>LinkedIn</a>
      </nav>
    </header>
  )
}

/* Scales the name so it always fills the width of the screen exactly. */
function useFitText() {
  const box = useRef<HTMLHeadingElement>(null)
  const text = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const fit = () => {
      const b = box.current, t = text.current
      if (!b || !t) return
      b.style.fontSize = '100px'
      const ratio = b.clientWidth / t.offsetWidth
      b.style.fontSize = `${Math.floor(100 * ratio * 0.995)}px`
    }
    fit()
    document.fonts?.ready.then(fit)
    const ro = new ResizeObserver(fit)
    if (box.current) ro.observe(box.current)
    return () => ro.disconnect()
  }, [])
  return { box, text }
}

function Hero() {
  const { box, text } = useFitText()
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase()
  return (
    <section className="hero" id="top">
      <div className="hero__stage">
        <h1 className="hero__name reveal-load" ref={box}>
          <span className="hero__fit" ref={text}>
            {profile.firstName} <span className="hero__last">{profile.lastName}</span>
          </span>
        </h1>
        <p className="sr-only">{profile.tagline}</p>
      </div>

      <div className="hero__bar">
        <span className="hero__cell"><span className="dot" /> <strong>Open to internship</strong></span>
        <span className="hero__cell">Based in {profile.locationShort}</span>
        <span className="hero__cell"><strong>Today:</strong>&nbsp;{today}</span>
        <a className="hero__cell hero__cell--end" href="#about">Scroll down {Icon.down}</a>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="display" data-reveal="mask"><span>About me</span></h2>
        <div className="about__grid">
          <article className="card card--intro" data-reveal>
            <span className="card__badge" aria-hidden="true">👋</span>
            <h3 className="card__title">{about.heading}</h3>
            {about.paragraphs.map((p) => (
              <p key={p} className="card__text">{p}</p>
            ))}
            <a className="pill pill--white" href={profile.resume} target="_blank" rel="noreferrer">
              {Icon.download} Download resume
            </a>
          </article>

          <article className="card card--photo" data-reveal style={{ "--d": "0.1s" } as React.CSSProperties}>
            <img src={profile.photo} alt="" />
            <div className="photo__bar">
              <div>
                <p className="photo__handle">{profile.githubHandle}</p>
                <p className="photo__status"><span className="dot" /> Open to internship</p>
              </div>
              <a className="pill pill--white pill--sm" href="#contact">Hire me</a>
            </div>
          </article>

          <article className="card card--edu" data-reveal>
            <div className="edu__top">
              <span className="round-icon">{Icon.cap}</span>
              <span className="tag tag--solid">{education.status}</span>
            </div>
            <p className="edu__school">{education.school}</p>
            <h3 className="edu__degree">{education.degree}</h3>
            <p className="edu__label">Relevant coursework</p>
            <ul className="chips chips--tiny">
              {education.courses.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <div className="edu__gpa">
              <span className="edu__gpa-num">{education.gpa}</span>
              <span className="edu__gpa-label">GPAX<br />/ 4.00</span>
            </div>
          </article>

          <article className="card card--stack" data-reveal style={{ "--d": "0.1s" } as React.CSSProperties}>
            <h3 className="stack__title">{Icon.terminal} Tech stack</h3>
            {skills.map((g) => (
              <div key={g.group} className="stack__group">
                <p className="edu__label">{g.group}</p>
                <ul className="chips">
                  {g.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </article>
        </div>
      </div>
    </section>
  )
}

function Shot({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false)
  const link = project.demo ?? project.code
  const img = !project.image || failed
    ? <div className="shot__empty"><span>{project.title}</span></div>
    : <img src={project.image} alt={`Screenshot of ${project.title}`} onError={() => setFailed(true)} />
  if (!link) return <div className="shot">{img}</div>
  return (
    <a className="shot" href={link} target="_blank" rel="noreferrer">
      {img}
      <span className="shot__overlay">{project.demo ? 'Open live demo' : 'View on GitHub'}</span>
    </a>
  )
}

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="display" data-reveal="mask"><span>Projects</span></h2>
        {projects.map((p) => (
          <article key={p.title} className="project">
            <div className="project__text" data-reveal>
              <span className="tag tag--outline">{p.category}</span>
              <h3 className="project__title">{p.title}</h3>
              <p className="project__desc">{p.description}</p>
              <dl className="project__stats">
                {p.stats.map((s) => (
                  <div key={s.label}>
                    <dt>{s.value}</dt>
                    <dd>{s.label}</dd>
                  </div>
                ))}
              </dl>
              <ul className="chips chips--project">
                {p.stack.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <div className="project__links">
                {p.code && (
                  <a className="textlink" href={p.code} target="_blank" rel="noreferrer">
                    {Icon.doc} Read the code
                  </a>
                )}
                {p.demo && (
                  <a className="btn btn--white" href={p.demo} target="_blank" rel="noreferrer">
                    Visit site {Icon.arrow}
                  </a>
                )}
              </div>
            </div>
            <div className="project__shot" data-reveal style={{ '--d': '0.15s' } as React.CSSProperties}>
              <Shot project={p} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Certificates() {
  if (certificates.length === 0) return null
  return (
    <section className="certs" id="certificates">
      <div className="container">
        <h2 className="display" data-reveal="mask"><span>Certificates</span></h2>
        <div className={`certs__grid${certificates.length === 1 ? ' certs__grid--single' : ''}`}>
          {certificates.map((c) => (
            <article key={c.title} className="card cert" data-reveal>
              {c.score && (
                <div className="cert__score">
                  <span className="cert__num">{c.score}</span>
                  <span className="cert__max">/100</span>
                </div>
              )}
              <div className="cert__body">
                <div className="cert__top">
                  <p className="edu__label">{c.issuer}</p>
                  {c.level && <span className="tag tag--solid">{c.level}</span>}
                </div>
                <h3 className="cert__title">{c.title}</h3>
                {c.description && <p className="card__text">{c.description}</p>}
                <div className="cert__foot">
                  {c.date && <span className="cert__date">{c.date}</span>}
                  {c.link && (
                    <a className="pill pill--white pill--sm" href={c.link} target="_blank" rel="noreferrer">
                      View certificate {Icon.arrow}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Opens Gmail's compose window in a new tab. Works without a mail app being set up on the computer. */
function gmailLink(subject = '', body = '') {
  const q = new URLSearchParams({ view: 'cm', fs: '1', to: profile.email, su: subject, body })
  return `https://mail.google.com/mail/?${q.toString()}`
}

type SendState = 'idle' | 'sending' | 'sent' | 'error'

function Contact() {
  const [copied, setCopied] = useState(false)
  const [state, setState] = useState<SendState>('idle')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.open(gmailLink(), '_blank', 'noopener')
    }
  }

  // Sends the message straight to my inbox through Web3Forms (free, no server needed).
  // Without an access key it falls back to opening Gmail with the message filled in.
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const f = new FormData(form)
    const subject = String(f.get('subject') || 'Internship opportunity')

    if (!profile.formAccessKey) {
      const body = `${f.get('message')}\n\n${f.get('name')}\n${f.get('email')}`
      window.open(gmailLink(subject, body), '_blank', 'noopener')
      return
    }

    setState('sending')
    try {
      f.append('access_key', profile.formAccessKey)
      f.set('subject', `[Portfolio] ${subject}`)
      f.append('from_name', 'Portfolio contact form')
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: f })
      const data = await res.json()
      if (!data.success) throw new Error(data.message)
      setState('sent')
      form.reset()
    } catch {
      setState('error')
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="container contact__grid">
        <div>
          <h2 className="display contact__title" data-reveal="mask"><span>Let's talk about an internship</span></h2>
          <p className="contact__text" data-reveal>
            Have a role for a software or game development intern? Fill out the form or email me directly.
          </p>

          <p className="edu__label">Direct email</p>
          <div className="email-card">
            <span className="round-icon">{Icon.mail}</span>
            <a href={gmailLink()} target="_blank" rel="noreferrer" className="email-card__addr">{profile.email}</a>
            <button type="button" className="icon-btn" onClick={copyEmail} aria-label="Copy email address">
              {copied ? Icon.check : Icon.copy}
            </button>
          </div>
          <p className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</p>

          <p className="edu__label">Find me</p>
          <div className="socials">
            <a className="square-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">{Icon.github}</a>
            <a className="square-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">{Icon.linkedin}</a>
            <a className="square-btn" href={gmailLink()} target="_blank" rel="noreferrer" aria-label="Email me">{Icon.mail}</a>
            <a className="square-btn" href={`tel:${profile.phone.replace(/-/g, '')}`} aria-label={`Call ${profile.phone}`}>{Icon.phone}</a>
          </div>
        </div>

        <form className="card form" onSubmit={send} data-reveal style={{ "--d": "0.15s" } as React.CSSProperties}>
          <div className="form__row">
            <label>Your name<input name="name" required placeholder="Jane Doe" /></label>
            <label>Your email<input name="email" type="email" required placeholder="jane@company.com" /></label>
          </div>
          <label>Subject<input name="subject" defaultValue="Internship opportunity" /></label>
          <label>Message<textarea name="message" rows={5} required placeholder="Tell me about the role…" /></label>
          {/* spam trap: real people never fill this in */}
          <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} aria-hidden="true" />
          <button type="submit" className="btn btn--white btn--block" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p className={`form__status form__status--${state}`} role="status">
            {state === 'sent' && 'Message sent. I will reply to your email soon.'}
            {state === 'error' && (
              <>Message not sent. Try again, or <a href={gmailLink()} target="_blank" rel="noreferrer">email me directly</a>.</>
            )}
          </p>
        </form>
      </div>

      <footer className="container footer">
        <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
        <span>Based in {profile.location}</span>
      </footer>
    </section>
  )
}

/* Adds .is-in to [data-reveal] elements as they scroll into view. */
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  useScrollReveal()
  useEffect(() => installUiSounds(), [])
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Certificates />
        <Contact />
      </main>
    </>
  )
}