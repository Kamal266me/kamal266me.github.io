import Link from 'next/link'
import { PROFILE } from '@/lib/content'

export default function Nav() {
  return (
    <nav className="nav">
      <Link href="/" className="nav-logo">{PROFILE.short}</Link>
      <div className="nav-links">
        <Link href="/#projects">Projects</Link>
        <Link href="/#publications">Publications</Link>
        <Link href="/#awards" className="hide-sm">Awards</Link>
        <a href={PROFILE.github} target="_blank" rel="noopener">GitHub</a>
      </div>
    </nav>
  )
}
