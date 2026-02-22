import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const speakers = [
  {
    name: 'Erik Nordström',
    title: 'CEO',
    company: 'Nordic Gaming Group',
    bio: '20 years in iGaming. Former M&A lead at Betsson.',
    initial: 'EN',
  },
  {
    name: 'Maria Lindqvist',
    title: 'CMO',
    company: 'Paf',
    bio: 'Brand strategy expert. Nordic market specialist.',
    initial: 'ML',
  },
  {
    name: 'Thomas Bergman',
    title: 'Founder',
    company: 'Arctic Ventures',
    bio: 'Serial entrepreneur. Early investor in 5 iGaming startups.',
    initial: 'TB',
  },
  {
    name: 'Sofia Virtanen',
    title: 'Head of Regulation',
    company: 'Veikkaus',
    bio: 'Leading voice on responsible gaming and compliance.',
    initial: 'SV',
  },
  {
    name: 'Anders Holm',
    title: 'CTO',
    company: 'LeoVegas',
    bio: 'Platform architecture. Scaled systems to 2M+ users.',
    initial: 'AH',
  },
  {
    name: 'Katrina Mäkäräinen',
    title: 'VP Partnerships',
    company: 'SoftSwiss',
    bio: 'Global B2B partnerships. 15+ years in gaming.',
    initial: 'KM',
  },
]

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible'))
      },
      { threshold: 0.1 }
    )
    el.querySelectorAll('.reveal').forEach((c) => observer.observe(c))
    return () => el.querySelectorAll('.reveal').forEach((c) => observer.unobserve(c))
  }, [])
  return ref
}

function Speakers() {
  const ref = useReveal()

  return (
    <main className="page-speakers">
      <header className="page-header reveal visible">
        <h1>The Speakers</h1>
        <div className="header-accent" />
      </header>

      <section className="speakers-grid" ref={ref}>
        {speakers.map((s, i) => (
          <div key={s.name} className="speaker-card glass card-radius reveal">
            <div className="speaker-avatar glass pill">{s.initial}</div>
            <h3 className="speaker-name">{s.name}</h3>
            <p className="speaker-meta">
              {s.title} · {s.company}
            </p>
            <p className="speaker-bio">{s.bio}</p>
            <a href="#" className="speaker-linkedin glass pill" aria-label="LinkedIn">
              in
            </a>
          </div>
        ))}
      </section>

      <div className="cta-speaker reveal">
        <Link to="/get-tickets" className="glass pill aurora-border cta-pill">
          Become a Speaker
        </Link>
      </div>
    </main>
  )
}

export default Speakers
