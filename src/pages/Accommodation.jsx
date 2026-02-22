import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const rooms = [
  {
    name: 'Shared Nordic Cabin',
    capacity: '2–4 guests',
    price: 189,
    features: ['Sauna Access', 'Mountain View'],
    size: 'small',
  },
  {
    name: 'Private Forest Room',
    capacity: '1–2 guests',
    price: 345,
    features: ['En-suite', 'Forest Trail', 'Breakfast Included'],
    size: 'medium',
  },
  {
    name: 'Arctic Suite',
    capacity: '2–6 guests',
    price: 599,
    features: ['Private Sauna', 'Mountain View', 'En-suite', 'Breakfast Included'],
    size: 'large',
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

function Accommodation() {
  const ref = useReveal()
  const navigate = useNavigate()

  return (
    <main className="page-accommodation">
      <header className="page-header reveal visible">
        <h1>Where You&apos;ll Stay</h1>
        <div className="header-accent" />
      </header>

      <section className="accommodation-intro reveal">
        <p className="intro-text glass-dark card-radius">
          Levi offers a range of accommodation from cozy shared cabins to luxurious Arctic
          suites. All options include access to resort facilities and the stunning Lapland
          landscape right outside your door.
        </p>
      </section>

      <section className="rooms-grid" ref={ref}>
        {rooms.map((r, i) => (
          <div
            key={r.name}
            className={`room-card glass card-radius reveal ${r.size} ${i === 2 ? 'aurora-border' : ''}`}
          >
            <h3 className="room-name">{r.name}</h3>
            <div className="room-capacity">
              <span className="icon">👤</span> {r.capacity}
            </div>
            <div className="room-features">
              {r.features.map((f) => (
                <span key={f} className="pill glass">
                  {f}
                </span>
              ))}
            </div>
            <p className="room-price">from €{r.price} / night</p>
            <button
              type="button"
              className="room-btn glass pill"
              onClick={() => navigate('/get-tickets')}
            >
              Select Room
            </button>
          </div>
        ))}
      </section>

      <section className="map-section reveal">
        <div className="map-wrapper">
          <iframe
            title="Levi, Finland"
            src="https://www.google.com/maps?q=Levi,+Finland&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="map-overlay glass-dark card-radius">
            <strong>Levi, Kittilä, Finnish Lapland</strong>
            <span>68.5517° N, 24.8307° E</span>
            <span>350km above the Arctic Circle</span>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Accommodation
