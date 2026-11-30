import Link from 'next/link'
import Nav from '@/components/Nav'
import { AWARDS, EXPERIENCE, PROFILE, PROJECTS, PUBLICATIONS, SKILLS } from '@/lib/content'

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

      <section className="stats">
        {[
          ['2', 'publications'],
          ['6', 'research & engineering projects'],
          ['3', 'research labs'],
          ['1', 'industry research internship'],
        ].map(([n, l]) => (
          <div key={l} className="stat">
            <div className="stat-n">{n}</div>
            <div className="stat-l">{l}</div>
          </div>
        ))}
      </section>

      <section id="projects" className="wrap section">
        <div className="section-head">
          <div className="kicker">Projects</div>
          <h2>What I have built</h2>
          <p className="section-sub">Each card opens a short write-up with the problem, the system architecture and the results.</p>
        </div>
        <div className="grid">
          {PROJECTS.map(p => (
            <Link key={p.slug} href={`/projects/${p.slug}/`} className="card">
              <div className="card-cover"><img src={p.cover} alt={p.name} /></div>
              <div className="card-body">
                <div className="card-meta">
                  <span>{p.org.split(' · ')[0]}</span>
                  <span>{p.period}</span>
                </div>
                <div className="card-title">{p.name}{p.zh && <span className="card-zh"> {p.zh}</span>}</div>
                <p className="card-tag">{p.tagline}</p>
                <div className="card-metrics">
                  {p.metrics.slice(0, 2).map(m => (
                    <div key={m.label}><strong>{m.value}</strong> <span>{m.label}</span></div>
                  ))}
                </div>
                <div className="tags">{p.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="publications" className="band">
        <div className="wrap section">
          <div className="section-head">
            <div className="kicker">Publications</div>
            <h2>Papers</h2>
          </div>
          <ol className="pubs">
            {PUBLICATIONS.map(p => (
              <li key={p.title} className="pub">
                <div className="pub-venue">{p.venue}</div>
                <div>
                  <div className="pub-title">
                    {p.href ? <a href={p.href} target="_blank" rel="noopener">{p.title}</a> : p.title}
                  </div>
                  <div className="pub-authors" dangerouslySetInnerHTML={{ __html: p.authors.replace('L.-C. Lee', '<strong>L.-C. Lee</strong>') }} />
                  <div className="pub-note">{p.note}{p.href && <> · <a href={p.href} target="_blank" rel="noopener">ACL Anthology</a></>}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="experience" className="wrap section">
        <div className="section-head">
          <div className="kicker">Experience</div>
          <h2>Timeline</h2>
        </div>
        <div className="timeline">
          {EXPERIENCE.map(r => (
            <div key={r.org + r.title} className="tl-item">
              <div className="tl-dot" data-current={r.period.includes('present')} />
              <div className="tl-period">{r.period}</div>
              <div className="tl-org">{r.org} <span className="tl-place">· {r.place}</span></div>
              <div className="tl-title">{r.title}</div>
              <ul>{r.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
              {r.project && <Link href={`/projects/${r.project}/`} className="tl-link">View project →</Link>}
            </div>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="wrap section two-col">
          <div>
            <div className="section-head">
              <div className="kicker">Awards</div>
              <h2>Recognition</h2>
            </div>
            <ul className="awards">
              {AWARDS.map(a => (
                <li key={a.what}><span>{a.what}</span><span className="muted mono">{a.when}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="section-head">
              <div className="kicker">Skills</div>
              <h2>Tools</h2>
            </div>
            <div className="skills">
              {SKILLS.map(([k, v]) => (
                <div key={k} className="skill"><div className="kicker">{k}</div><div>{v}</div></div>
              ))}
            </div>
          </div>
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
