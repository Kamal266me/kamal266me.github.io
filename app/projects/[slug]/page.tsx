import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Mermaid from '@/components/Mermaid'
import Cover from '@/components/Cover'
import { PROJECTS } from '@/lib/content'
import { EVIDENCE } from '@/lib/evidence'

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
  const ev = EVIDENCE[p.slug] ?? {}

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
              
            </div>
            <div className="hero-actions">
              {p.links.map((l, k) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener" className={k === 0 ? 'btn btn-primary' : 'btn'}>{l.label} ↗</a>
              ))}
            </div>
          </div>
          <Cover p={p} className="detail-cover" />
        </div>

        <section className="block">
          <h2><span className="num">01</span> Research question</h2>
          <p className="lead-q">{p.question}</p>
          <p>{p.problem}</p>
        </section>

        <section className="block">
          <h2><span className="num">02</span> Method</h2>
          <div className="diagram-box"><Mermaid code={p.diagram} /></div>
          {p.diagramNote && <p className="muted small">{p.diagramNote}</p>}
          <ul>{p.approach.map(a => <li key={a}>{a}</li>)}</ul>
          <p className="mine"><span className="kicker">My part</span>{p.myPart.join(' ')}</p>
          <div className="tags">{p.stack.map(s => <span key={s} className="tag">{s}</span>)}</div>
        </section>

        <section className="block">
          <h2><span className="num">03</span> Results</h2>
          <div className="metric-row">
            {p.metrics.map(m => (
              <div key={m.label} className="metric"><div className="metric-v">{m.value}</div><div className="metric-l">{m.label}</div></div>
            ))}
          </div>
          <ul>{p.results.map(r => <li key={r}>{r}</li>)}</ul>

          {ev.table && (
            <figure className="ev-table">
              <figcaption>{ev.table.caption}</figcaption>
              <div className="ev-scroll">
                <table>
                  <thead><tr>{ev.table.head.map(h => <th key={h}>{h}</th>)}</tr></thead>
                  <tbody>{ev.table.rows.map(r => <tr key={r[0]}>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
              {ev.table.note && <p className="ev-note">{ev.table.note}</p>}
            </figure>
          )}

          {ev.figures?.map(f => (
            <figure key={f.src} className="ev-fig">
              <img src={f.src} alt={f.caption} loading="lazy" />
              <figcaption>{f.caption}</figcaption>
            </figure>
          ))}

          {ev.phones && (
            <div className="ev-phones">
              {ev.phones.map(f => (
                <figure key={f.src}><img src={f.src} alt={f.caption} loading="lazy" /><figcaption>{f.caption}</figcaption></figure>
              ))}
            </div>
          )}

          {ev.video && (
            <figure className="ev-fig">
              <div className="ev-video">
                <iframe src={`https://www.youtube-nocookie.com/embed/${ev.video.id}`} title={ev.video.caption} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen />
              </div>
              <figcaption>{ev.video.caption}</figcaption>
            </figure>
          )}
        </section>

        <Link href={`/projects/${next.slug}/`} className="next">
          <span className="kicker">Next project</span>
          <span className="next-name">{next.name} →</span>
        </Link>
      </article>
    </>
  )
}
