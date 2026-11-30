import type { Project } from '@/lib/content'

/** Project cover: the image if one is set, otherwise a soft two-tone placeholder. */
export default function Cover({ p, className }: { p: Project; className?: string }) {
  if (p.cover) return <img src={p.cover} alt="" className={className} />
  const [a, b] = p.tone
  return (
    <div
      className={`cover-ph ${className ?? ''}`}
      style={{ background: `radial-gradient(120% 90% at 20% 15%, ${a} 0%, transparent 60%), radial-gradient(110% 100% at 85% 90%, ${b} 0%, transparent 65%), linear-gradient(135deg, ${a}, ${b})` }}
    />
  )
}
