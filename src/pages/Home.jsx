import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Logo from '../components/Logo'

function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    const children = el.querySelectorAll('.reveal')
    children.forEach((c) => observer.observe(c))
    return () => children.forEach((c) => observer.unobserve(c))
  }, [])

  return ref
}

function Home() {
  const pillarsRef = useReveal()
  const statsRef = useReveal()

  return (
    <main className="page-home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content reveal visible">
          <Logo />
          <h2 className="hero-subhead">An Exclusive iGaming Executive Retreat</h2>
          <p className="hero-body">
            A private gathering of iGaming decision-makers in the heart of Lapland. Four days
            of strategy, partnerships, and Arctic experiences.
          </p>
          <Link to="/get-tickets" className="cta-btn glass-dark pill">
            Book your tickets
          </Link>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="pillars" ref={pillarsRef}>
        <div className="pillars-grid">
          <div className="pillar-card glass card-radius reveal">
            <span className="pillar-icon">🌲</span>
            <h3 className="pillar-title">The Setting</h3>
            <p className="pillar-desc">
              Levi, Finnish Lapland. Snow-dusted forests, northern lights, and Arctic silence.
              A world away from the noise—the perfect backdrop for strategic conversations.
            </p>
          </div>
          <div className="pillar-card glass card-radius reveal">
            <span className="pillar-icon">🤝</span>
            <h3 className="pillar-title">The Network</h3>
            <p className="pillar-desc">
              CEOs, CMOs, and founders from the world&apos;s leading iGaming brands. Strictly
              invitation-driven. No crowds—only decision-makers who shape the industry.
            </p>
          </div>
          <div className="pillar-card glass card-radius reveal">
            <span className="pillar-icon">📅</span>
            <h3 className="pillar-title">The Agenda</h3>
            <p className="pillar-desc">
              Four days of keynotes, workshops, and Arctic experiences. Strategy by day,
              connection by night. <Link to="/program">Explore the full program →</Link>
            </p>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="stats-strip" ref={statsRef}>
        <div className="stats-inner glass-dark reveal">
          <span>50+ Executives</span>
          <span className="dot">·</span>
          <span>4 Days</span>
          <span className="dot">·</span>
          <span>1 Arctic Location</span>
          <span className="dot">·</span>
          <span>Infinite Connections</span>
        </div>
      </section>
    </main>
  )
}

export default Home
