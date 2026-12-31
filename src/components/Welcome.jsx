import { useEffect, useRef, useState } from 'react'
import { STORY } from '../content/photos.js'
import { WELCOME } from '../content/words.js'

const NEW_YEAR = new Date(2027, 0, 1).getTime() // midnight on the visitor's own clock
const two = (n) => String(n).padStart(2, '0')

const heartPoint = (a) => [
  16 * Math.sin(a) ** 3,
  -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)),
]

// Angles spaced by distance along the outline, so stars spread evenly around the heart
const HEART_ANGLES = []
for (let a = 0, travelled = 0, [px, py] = heartPoint(0); a < Math.PI * 2; a += 0.002) {
  const [x, y] = heartPoint(a)
  travelled += Math.hypot(x - px, y - py)
  while (HEART_ANGLES.length * 0.1 < travelled) HEART_ANGLES.push(a)
  px = x
  py = y
}

/** Hundreds of stars fly in and settle into a glowing heart. */
function StarHeart() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const size = 720
    canvas.width = canvas.height = size
    const spread = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5
    const dust = Array.from({ length: 2200 }, () => {
      const a = HEART_ANGLES[Math.floor(Math.random() * HEART_ANGLES.length)]
      const [heartX, heartY] = heartPoint(a)
      const loose = Math.random() < 0.3 ? 85 : 26
      const x = 360 + heartX * 17.5 + spread() * loose
      const y = 335 + heartY * 17.5 + spread() * loose
      const side = x / size + spread() * 0.12
      return {
        x, y,
        fromX: 360 + Math.cos(a) * 700 * Math.random(), fromY: 360 + Math.sin(a) * 700 * Math.random(),
        color: side < 0.3 ? '#ffab8a' : side < 0.52 ? '#ff8fc4' : side < 0.75 ? '#d59bff' : '#a9b4ff',
        r: Math.random() < 0.06 ? 2.8 : 0.6 + Math.random() * 1.2,
        delay: Math.random() * 0.9, phase: Math.random() * 6.3,
      }
    })
    let frame
    let start = null

    function draw(now) {
      start ??= now
      const time = calm ? 99 : (now - start) / 1000
      ctx.clearRect(0, 0, size, size)
      ctx.globalCompositeOperation = 'lighter'
      for (const p of dust) {
        const t = Math.min(1, Math.max(0, (time - p.delay) / 1.9))
        const e = 1 - (1 - t) ** 4
        const x = p.fromX + (p.x - p.fromX) * e
        const y = p.fromY + (p.y - p.fromY) * e
        ctx.fillStyle = p.color
        ctx.globalAlpha = t * (0.55 + 0.45 * Math.sin(time * 2 + p.phase))
        ctx.fillRect(x - p.r, y - p.r, p.r * 2, p.r * 2)
        if (p.r > 2) {
          ctx.globalAlpha *= 0.16
          ctx.beginPath()
          ctx.arc(x, y, 13, 0, 6.3)
          ctx.fill()
        }
      }
      if (!calm) frame = requestAnimationFrame(draw)
    }
    // Only animate while it is on screen
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(draw)
    })
    observer.observe(canvas)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" />
}

export default function Welcome({ onBegin, onMidnight }) {
  const [left, setLeft] = useState(() => NEW_YEAR - Date.now())
  const arrived = left <= 0
  const words = arrived ? WELCOME.after : WELCOME.before

  useEffect(() => {
    if (arrived) return
    const timer = setInterval(() => {
      const now = NEW_YEAR - Date.now()
      setLeft(now)
      if (now <= 0) {
        clearInterval(timer)
        onMidnight()
      }
    }, 250)
    return () => clearInterval(timer)
  }, [arrived, onMidnight])

  const seconds = Math.max(0, Math.ceil(left / 1000))

  return (
    <>
      <section className="welcome" id="welcome">
        <div className="star-heart">
          <StarHeart />
          {arrived ? (
            <strong className="star-heart__year">2027</strong>
          ) : (
            <div className="countdown" role="timer" aria-label="Time left until 2027">
              {[[Math.floor(seconds / 3600), 'hours'], [Math.floor(seconds / 60) % 60, 'min'], [seconds % 60, 'sec']].map(([n, unit]) => (
                <span key={unit}><b key={n}>{two(n)}</b>{unit}</span>
              ))}
            </div>
          )}
        </div>
        <div className="welcome__words">
          <h1>{words.title} <em>Monie</em></h1>
          <p>{words.line}</p>
          <button type="button" className="button" onClick={onBegin}>{WELCOME.button}</button>
        </div>
      </section>

      <div id="story">
        {STORY.map(({ src, alt, caption }) => (
          <section className="scene" key={src} data-reveal>
            <div className="scene__photo"><img src={src} alt={alt} /></div>
            <p>{caption}</p>
          </section>
        ))}
      </div>
    </>
  )
}
