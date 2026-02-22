function Logo({ size = 'default' }) {
  const scale = size === 'small' ? 0.6 : 1
  const w = 200 * scale
  return (
    <div className="logo-block" style={{ transform: `scale(${scale})` }}>
      {/* Mountain peak — triangle outline + inner accent, horizontal base */}
      <svg viewBox="0 0 200 70" width={w} className="logo-mountain">
        <path
          d="M 100 8 L 158 58 L 42 58 Z"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d="M 100 20 L 125 56 L 75 56 Z"
          fill="rgba(255,255,255,0.2)"
          stroke="none"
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
      <h1 className="logo-title">LEVI RETREAT</h1>
      <p className="logo-year">2026</p>
    </div>
  )
}

export default Logo
