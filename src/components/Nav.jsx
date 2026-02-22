import { useState, useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import './Nav.css'

const navItems = [
  { path: '/', label: 'Main' },
  { path: '/program', label: 'Program' },
  { path: '/speakers', label: 'Sponsors' },
  { path: '/accommodation', label: 'Accommodation' },
  { path: '/get-tickets', label: 'Book the Room' },
]

const ANIMATION_TIME = 600
const P_COUNT = 15
const MIN_DISTANCE = 20
const MAX_DISTANCE = 42
const MAX_ROTATE = 75
const TIME_VARIANCE = 300
const COLORS = [1, 2, 3, 1, 2, 3, 1, 4]

function noise(n = 1) {
  return n / 2 - Math.random() * n
}

function getXY(distance, pointIndex, totalPoints) {
  const x = distance * Math.cos((((360 + noise(8)) / totalPoints) * pointIndex * Math.PI) / 180)
  const y = distance * Math.sin((((360 + noise(8)) / totalPoints) * pointIndex * Math.PI) / 180)
  return [x, y]
}

function createParticle(i, t, d, r) {
  const minD = d[0]
  const maxD = d[1]
  let rotate = noise(r / 10)
  return {
    start: getXY(minD, P_COUNT - i, P_COUNT),
    end: getXY(maxD + noise(7), P_COUNT - i, P_COUNT),
    time: t,
    scale: 1 + noise(0.2),
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    rotate: rotate > 0 ? (rotate + r / 20) * 10 : (rotate - r / 20) * 10,
  }
}

function Nav() {
  const navRef = useRef(null)
  const effectFilterRef = useRef(null)
  const effectTextRef = useRef(null)
  const [effectText, setEffectText] = useState('Main')
  const [effectVisible, setEffectVisible] = useState(false)
  const location = useLocation()

  const updateEffectPosition = (element) => {
    if (!element || !effectFilterRef.current || !effectTextRef.current) return
    const pos = element.getBoundingClientRect()
    const styles = {
      left: `${pos.x}px`,
      top: `${pos.y}px`,
      width: `${pos.width}px`,
      height: `${pos.height}px`,
    }
    Object.assign(effectFilterRef.current.style, styles)
    Object.assign(effectTextRef.current.style, styles)
    setEffectVisible(true)
    setEffectText(element.innerText)
  }

  const makeParticles = (el) => {
    if (!el) return
    const d = [90, 10]
    const r = 100
    const bubbleTime = ANIMATION_TIME * 2 + TIME_VARIANCE

    for (let i = 0; i < P_COUNT; i++) {
      const t = ANIMATION_TIME * 2 + noise(TIME_VARIANCE * 2)
      const p = createParticle(i, t, d, r)
      setTimeout(() => {
        const particle = document.createElement('span')
        const point = document.createElement('span')
        particle.className = 'gooey-nav__particle'
        particle.style.cssText = `
          --start-x: ${p.start[0]}px;
          --start-y: ${p.start[1]}px;
          --end-x: ${p.end[0]}px;
          --end-y: ${p.end[1]}px;
          --time: ${p.time}ms;
          --scale: ${p.scale};
          --color: var(--color-${p.color}, white);
          --rotate: ${p.rotate}deg;
        `
        point.className = 'gooey-nav__point'
        particle.append(point)
        el.classList.add('gooey-nav__effect-active')
        el.append(particle)

        setTimeout(() => {
          try {
            particle.remove()
          } catch (e) {}
        }, t)
      }, 30 + i * 5)
    }
  }

  const activate = (liEl, skipParticles = false) => {
    if (!navRef.current || !effectFilterRef.current || !effectTextRef.current || !liEl) return

    const wasActive = liEl.classList.contains('active')
    const lis = navRef.current.querySelectorAll('li')
    lis.forEach((l) => l.classList.remove('active'))
    effectFilterRef.current.querySelectorAll('.gooey-nav__particle').forEach((p) => p.remove())
    effectTextRef.current.classList.remove('active')

    liEl.classList.add('active')
    updateEffectPosition(liEl)

    setTimeout(() => {
      effectTextRef.current.classList.add('active')
    }, 100)

    if (!skipParticles && !wasActive) {
      makeParticles(effectFilterRef.current)
    }
  }

  useEffect(() => {
    const activePath = navItems.find((i) => i.path === location.pathname)?.path || '/'
    const activeLi = navRef.current?.querySelector(`li[data-path="${activePath}"]`) || navRef.current?.querySelector('li')
    if (activeLi) activate(activeLi, true)
  }, [location.pathname])

  useEffect(() => {
    const timer = setTimeout(() => {
      const activePath = navItems.find((i) => i.path === location.pathname)?.path || '/'
      const activeLi = navRef.current?.querySelector(`li[data-path="${activePath}"]`) || navRef.current?.querySelector('li')
      if (activeLi) {
        activate(activeLi, true)
        effectTextRef.current?.classList.add('active')
      }
    }, 250)

    const resizeObserver = new ResizeObserver(() => {
      const active = navRef.current?.querySelector('li.active')
      if (active) updateEffectPosition(active)
    })
    resizeObserver.observe(document.body)
    return () => {
      clearTimeout(timer)
      resizeObserver.disconnect()
    }
  }, [])

  return (
    <>
      <nav className="gooey-nav" ref={navRef}>
        <ul>
          {navItems.map((item) => (
            <li
              key={item.path}
              data-path={item.path}
              className={location.pathname === item.path ? 'active' : ''}
            >
              <NavLink
                to={item.path}
                onClick={(e) => {
                  const li = e.currentTarget.closest('li')
                  if (li && !li.classList.contains('active')) activate(li)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    const li = e.currentTarget.closest('li')
                    if (li && !li.classList.contains('active')) activate(li)
                  }
                }}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <span className="gooey-nav__effect gooey-nav__effect--filter" ref={effectFilterRef} />
      <span
        className={`gooey-nav__effect gooey-nav__effect--text ${effectVisible ? '' : 'gooey-nav__effect--hidden'}`}
        ref={effectTextRef}
      >
        {effectText}
      </span>
    </>
  )
}

export default Nav
