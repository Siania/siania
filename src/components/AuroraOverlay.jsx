import { useMemo } from 'react'

function AuroraOverlay() {
  const stars = useMemo(() => {
    const arr = []
    for (let i = 0; i < 60; i++) {
      arr.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 80,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 3,
        duration: 2 + Math.random() * 2,
      })
    }
    return arr
  }, [])

  return (
    <>
      <div className="aurora-base">
        <div className="aurora-band aurora-band-1" />
        <div className="aurora-band aurora-band-2" />
        <div className="aurora-band aurora-band-3" />
        <div className="aurora-band aurora-band-4" />
      </div>
      <div className="aurora-overlay" />
      <div className="stars">
        {stars.map((s) => (
          <span
            key={s.id}
            className="star"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>
    </>
  )
}

export default AuroraOverlay
