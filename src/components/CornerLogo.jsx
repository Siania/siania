import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function CornerLogo() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    handleScroll() // init
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <Link
      to="/"
      className={`corner-logo ${scrolled ? 'corner-logo--active' : 'corner-logo--top'}`}
      aria-label="Levi Retreat 2026 - Home"
    >
      <svg viewBox="0 0 200 70" className="corner-logo__svg">
        <path
          d="M 100 8 L 158 58 L 42 58 Z"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <line
          x1="25"
          y1="58"
          x2="175"
          y2="58"
          stroke="white"
          strokeWidth="1"
          opacity="0.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="corner-logo__text">LEVI RETREAT</span>
      <span className="corner-logo__year">2026</span>
    </Link>
  )
}

export default CornerLogo
