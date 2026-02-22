import { useEffect, useRef } from 'react'

const schedule = [
  {
    day: '01',
    date: 'March 12',
    sessions: [
      { title: 'Welcome & Opening Keynote', tag: 'Keynote' },
      { title: 'State of iGaming 2026', tag: 'Keynote' },
      { title: 'Arctic Welcome Dinner', tag: 'Networking Dinner' },
    ],
  },
  {
    day: '02',
    date: 'March 13',
    sessions: [
      { title: 'Regulatory Deep Dive Workshop', tag: 'Workshop' },
      { title: 'Partner Speed-Dating', tag: 'Workshop' },
      { title: 'Northern Lights Safari', tag: 'Arctic Experience' },
    ],
  },
  {
    day: '03',
    date: 'March 14',
    sessions: [
      { title: 'AI & Personalization Panel', tag: 'Keynote' },
      { title: 'Brand Strategy Masterclass', tag: 'Workshop' },
      { title: 'Ice Fishing & Sauna', tag: 'Arctic Experience' },
    ],
  },
  {
    day: '04',
    date: 'March 15',
    sessions: [
      { title: 'Closing Thoughts & 2027 Preview', tag: 'Keynote' },
      { title: 'Farewell Brunch', tag: 'Networking Dinner' },
    ],
  },
]

const experiences = [
  {
    title: 'Northern Lights Snowmobile Safari',
    icon: '❄️',
    desc: 'Explore frozen landscapes under the aurora. Guided expedition through Levi\'s backcountry.',
  },
  {
    title: 'Ice Fishing Masterclass',
    icon: '🎣',
    desc: 'Traditional Lapland technique. Catch your dinner, then cook it over an open fire.',
  },
  {
    title: 'Arctic Sauna Ceremony',
    icon: '🧖',
    desc: 'Authentic Finnish sauna ritual. Hot steam, cold plunge, northern sky above.',
  },
]

const tagColors = {
  Keynote: 'var(--aurora-teal)',
  Workshop: 'var(--aurora-green)',
  'Arctic Experience': 'var(--aurora-violet)',
  'Networking Dinner': 'var(--aurora-violet)',
}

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

function Program() {
  const timelineRef = useReveal()
  const expRef = useReveal()

  return (
    <main className="page-program">
      <header className="page-header reveal visible">
        <h1>The Program</h1>
        <div className="header-accent" />
      </header>

      <section className="timeline" ref={timelineRef}>
        <div className="timeline-line" />
        {schedule.map((item, i) => (
          <div
            key={item.day}
            className={`timeline-item reveal ${i % 2 === 0 ? 'left' : 'right'}`}
          >
            <div className="timeline-card glass card-radius">
              <span className="timeline-day">Day {item.day}</span>
              <span className="timeline-date">{item.date}</span>
              <ul className="timeline-sessions">
                {item.sessions.map((s, j) => (
                  <li key={j}>
                    <span
                      className="timeline-tag pill"
                      style={{ borderColor: tagColors[s.tag] || 'var(--aurora-teal)' }}
                    >
                      {s.tag}
                    </span>
                    {s.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      <section className="experiences" ref={expRef}>
        <h2 className="section-title reveal">Special Experiences</h2>
        <div className="experiences-grid">
          {experiences.map((e, i) => (
            <div key={e.title} className="exp-card glass card-radius reveal">
              <span className="exp-icon glass pill">{e.icon}</span>
              <h3>{e.title}</h3>
              <p>{e.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Program
