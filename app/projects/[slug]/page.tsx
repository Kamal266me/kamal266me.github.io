import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Mermaid from '@/components/Mermaid'
import { PROJECTS } from '@/lib/content'

export const dynamicParams = false

export function generateStaticParams() {
  return PROJECTS.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = PROJECTS.find(x => x.slug === slug)
  return { title: p ? `${p.name} · Nia Lee` : 'Nia Lee', description: p?.tagline }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const i = PROJECTS.findIndex(x => x.slug === slug)
  if (i < 0) notFound()
  const p = PROJECTS[i]
  const next = PROJECTS[(i + 1) % PROJECTS.length]

  return (
    <>
      <Nav />
      <article className="wrap detail">
        <Link href="/#projects" className="back">← All projects</Link>

        <div className="detail-head">
          <div>
            <div className="eyebrow">{p.org}</div>
            <h1 className="detail-title">{p.name}{p.zh && <span className="detail-zh">{p.zh}</span>}</h1>
            <p className="detail-tagline">{p.tagline}</p>
            <div className="detail-facts">
              <div><span className="kicker">Period</span>{p.period}</div>
              <div><span className="kicker">Role</span>{p.role}</div>
              <div><span className="kicker">Repo</span>{p.repo}</div>
            </div>
            <div className="hero-actions">
              {p.links.map((l, k) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener" className={k === 0 ? 'btn btn-primary' : 'btn'}>{l.label} ↗</a>
              ))}
            </div>
          </div>
          <img src={p.cover} alt="" className="detail-cover" />
        </div>

        <div className="metric-row">
          {p.metrics.map(m => (
            <div key={m.label} className="metric"><div className="metric-v">{m.value}</div><div className="metric-l">{m.label}</div></div>
          ))}
        </div>

        <section className="block">
          <h2><span className="num">01</span> Problem</h2>
          <p>{p.problem}</p>
        </section>

        <section className="block">
          <h2><span className="num">02</span> System architecture</h2>
          <div className="diagram-box"><Mermaid code={p.diagram} /></div>
          {p.diagramNote && <p className="muted small">{p.diagramNote}</p>}
          <ul>{p.approach.map(a => <li key={a}>{a}</li>)}</ul>
        </section>

        <section className="block">
          <h2><span className="num">03</span> Results</h2>
          <ul>{p.results.map(r => <li key={r}>{r}</li>)}</ul>
        </section>

        <section className="block two-col">
          <div>
            <h2><span className="num">04</span> My part</h2>
            <ul>{p.myPart.map(r => <li key={r}>{r}</li>)}</ul>
          </div>
          <div>
            <h2><span className="num">05</span> Stack</h2>
            <div className="tags">{p.stack.map(s => <span key={s} className="tag">{s}</span>)}</div>
          </div>
        </section>

        <Link href={`/projects/${next.slug}/`} className="next">
          <span className="kicker">Next project</span>
          <span className="next-name">{next.name} →</span>
        </Link>
      </article>
    </>
  )
}
