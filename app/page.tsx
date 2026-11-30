import Nav from '@/components/Nav'
import ProjectSlider from '@/components/ProjectSlider'
import { AWARDS, PROFILE, PROJECTS, PUBLICATIONS, SKILLS } from '@/lib/content'

export default function Home() {
  return (
    <>
      <Nav />

      <header className="hero wrap">
        <div className="hero-text">
          <div className="eyebrow">National Taiwan University · Taipei</div>
          <h1 className="hero-name">
            Liang-Chieh <em>(Nia)</em> Lee
          </h1>
          <p className="hero-line">{PROFILE.line}</p>
          <p className="hero-intro">{PROFILE.intro}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View projects →</a>
            <a href={PROFILE.github} className="btn" target="_blank" rel="noopener">GitHub</a>
            <a href={PROFILE.linkedin} className="btn" target="_blank" rel="noopener">LinkedIn</a>
          </div>
        </div>
        <div className="hero-art">
          <img src="/flower.jpg" alt="" className="hero-img" />
          <div className="hero-chips">
            {PROFILE.interests.map(i => <span key={i} className="chip">{i}</span>)}
          </div>
        </div>
      </header>

      <section id="projects" className="section projects-section">
        <div className="wrap section-head">
          <div className="kicker">Projects</div>
          <h2>Research and projects</h2>
          <p className="section-sub">Each card starts from the problem, then the result. Open one for the method and system architecture.</p>
        </div>
        <ProjectSlider projects={PROJECTS} />
      </section>

      <section id="publications" className="wrap section">
        <div className="section-head">
          <div className="kicker">Publications</div>
          <h2>Publications</h2>
        </div>
        <ol className="pubs">
          {PUBLICATIONS.map(p => (
            <li key={p.title} className="pub">
              <div className="pub-year">{p.venue.match(/\d{4}/)?.[0]}</div>
              <div className="pub-main">
                <div className="pub-title">
                  {p.href ? <a href={p.href} target="_blank" rel="noopener">{p.title}</a> : p.title}
                </div>
                <div className="pub-authors" dangerouslySetInnerHTML={{ __html: p.authors.replace('L.-C. Lee', '<strong>L.-C. Lee</strong>') }} />
                <div className="pub-venue"><em>{p.venue}</em> · {p.note}</div>
                {(p.href || p.pdf) && (
                  <div className="pub-links">
                    {p.pdf && <a href={p.pdf} target="_blank" rel="noopener">PDF</a>}
                    {p.href && <a href={p.href} target="_blank" rel="noopener">{p.site ?? 'Link'}</a>}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="awards" className="wrap section two-col plain">
        <div>
          <h2 className="plain-h">Awards</h2>
          <ul className="awards">
            {AWARDS.map(a => (
              <li key={a.what}><span>{a.what}</span><span className="muted mono">{a.when}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="plain-h">Skills</h2>
          <dl className="skills">
            {SKILLS.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <footer className="footer wrap">
        <div>
          <div className="footer-name">{PROFILE.name}</div>
          <div className="footer-links">
            <a href={PROFILE.github} target="_blank" rel="noopener">GitHub</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          </div>
        </div>
        <div className="mono muted small">NTU · Taipei · 2026</div>
      </footer>
    </>
  )
}
