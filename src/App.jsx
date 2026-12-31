import { useCallback, useEffect, useRef, useState } from 'react'
import Welcome from './components/Welcome.jsx'
import Memories from './components/Memories.jsx'
import LoveLetter from './components/LoveLetter.jsx'
import Reasons from './components/Reasons.jsx'
import FinalSurprise from './components/FinalSurprise.jsx'

const COLORS = ['#b08fe4', '#e8aacb', '#f7e6f0', '#ffffff']
const random = (min, max) => min + Math.random() * (max - min)
const pick = (list) => list[Math.floor(Math.random() * list.length)]
const calmMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function drawHeart(ctx, x, y, size, angle = 0) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.scale(size, size)
  ctx.beginPath()
  ctx.moveTo(0, 0.9)
  ctx.bezierCurveTo(-1.5, -0.1, -0.9, -1.1, 0, -0.4)
  ctx.bezierCurveTo(0.9, -1.1, 1.5, -0.1, 0, 0.9)
  ctx.fill()
  ctx.restore()
}

/**
 * Two full-screen canvases:
 *  - back:  twinkling stars and floating hearts, behind the words
 *  - front: cursor sparkles and the heart explosion, above everything
 * `burstRef.current(x, y)` sets off the explosion.
 */
function Galaxy({ burstRef }) {
  const backRef = useRef(null)
  const frontRef = useRef(null)

  useEffect(() => {
    const back = backRef.current.getContext('2d')
    const front = frontRef.current.getContext('2d')
    const calm = calmMotion()
    let width, height, stars, hearts, frame
    let sparks = []
    let lastTime = performance.now()

    const newHeart = (y) => ({
      x: random(0, width),
      y,
      size: random(5, 13),
      speed: random(12, 30),
      sway: random(0, Math.PI * 2),
      color: pick(COLORS.slice(0, 3)),
      alpha: random(0.15, 0.45),
    })

    function drawStars(time) {
      back.clearRect(0, 0, width, height)
      back.fillStyle = '#fff'
      for (const star of stars) {
        const twinkle = calm ? 0.7 : 0.5 + 0.5 * Math.sin(time * star.speed + star.phase)
        back.globalAlpha = 0.15 + twinkle * 0.8
        back.beginPath()
        back.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        back.fill()
      }
    }

    function resize() {
      // Phone address bars change the height while scrolling: only re-seed on a real change.
      const sameWidth = width === innerWidth
      width = innerWidth
      height = innerHeight
      const ratio = Math.min(devicePixelRatio || 1, 2)
      for (const ctx of [back, front]) {
        ctx.canvas.width = width * ratio
        ctx.canvas.height = height * ratio
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      }
      if (!sameWidth || !stars) {
        stars = Array.from({ length: Math.min(220, Math.round((width * height) / 4200)) }, () => ({
          x: random(0, width),
          y: random(0, Math.max(height, screen.height)),
          size: Math.random() < 0.08 ? random(1.4, 2.1) : random(0.4, 1.1),
          speed: random(0.6, 2.2),
          phase: random(0, Math.PI * 2),
        }))
        hearts = calm ? [] : Array.from({ length: width < 700 ? 12 : 22 }, () => newHeart(random(0, height)))
      }
      if (calm) drawStars(0)
    }

    function tick(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      drawStars(now / 1000)

      hearts.forEach((heart, i) => {
        heart.y -= heart.speed * dt
        heart.sway += dt
        if (heart.y < -20) hearts[i] = newHeart(height + 20)
        back.globalAlpha = heart.alpha
        back.fillStyle = heart.color
        drawHeart(back, heart.x + Math.sin(heart.sway) * 14, heart.y, heart.size, Math.sin(heart.sway) * 0.25)
      })

      front.clearRect(0, 0, width, height)
      sparks = sparks.filter((spark) => (spark.age += dt) < spark.life)
      for (const spark of sparks) {
        if (spark.age < 0) continue // waiting for its turn in the explosion
        spark.vy += spark.gravity * dt
        spark.vx *= 1 - spark.drag * dt
        spark.vy *= 1 - spark.drag * dt
        spark.x += spark.vx * dt
        spark.y += spark.vy * dt
        const left = 1 - spark.age / spark.life
        front.globalAlpha = Math.min(1, left * 1.6)
        front.fillStyle = spark.color
        if (spark.heart) {
          front.globalAlpha *= 0.25
          drawHeart(front, spark.x, spark.y, spark.size * 1.9, spark.angle) // soft glow
          front.globalAlpha *= 4
          drawHeart(front, spark.x, spark.y, spark.size, spark.angle)
        } else {
          const s = spark.size * left
          front.beginPath()
          front.moveTo(spark.x, spark.y - s)
          front.quadraticCurveTo(spark.x, spark.y, spark.x + s, spark.y)
          front.quadraticCurveTo(spark.x, spark.y, spark.x, spark.y + s)
          front.quadraticCurveTo(spark.x, spark.y, spark.x - s, spark.y)
          front.quadraticCurveTo(spark.x, spark.y, spark.x, spark.y - s)
          front.fill()
        }
      }
      frame = requestAnimationFrame(tick)
    }

    function sparkle(event) {
      if (sparks.length > 500) return
      for (let i = 0; i < 2; i++) {
        sparks.push({
          x: event.clientX + random(-6, 6), y: event.clientY + random(-6, 6),
          vx: random(-25, 25), vy: random(-30, 15), gravity: 40, drag: 0.5,
          size: random(4, 10), angle: 0, color: pick(COLORS), age: 0, life: random(0.4, 0.9),
        })
      }
    }

    burstRef.current = (x, y) => {
      if (calm) return
      for (let wave = 0; wave < 3; wave++) {
        for (let i = 0; i < 70; i++) {
          const angle = random(0, Math.PI * 2)
          const speed = random(120, 900)
          sparks.push({
            x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 120,
            gravity: 170, drag: 1.5, size: random(5, 17), angle: random(-0.6, 0.6),
            color: pick(COLORS), heart: i % 4 !== 0, age: -wave * 0.35, life: random(1.6, 3.4),
          })
        }
      }
    }

    resize()
    addEventListener('resize', resize)
    if (!calm) {
      addEventListener('pointermove', sparkle)
      addEventListener('pointerdown', sparkle)
      frame = requestAnimationFrame(tick)
    }
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('resize', resize)
      removeEventListener('pointermove', sparkle)
      removeEventListener('pointerdown', sparkle)
    }
  }, [burstRef])

  return (
    <>
      <div className="nebula" aria-hidden="true" />
      <canvas ref={backRef} className="sky sky--back" aria-hidden="true" />
      <canvas ref={frontRef} className="sky sky--front" aria-hidden="true" />
    </>
  )
}

/** Marks every [data-reveal] element as seen when it scrolls in; App.css animates it. */
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.dataset.seen = ''
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.2 },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export default function App() {
  const audioRef = useRef(null)
  const burstRef = useRef(() => {})
  const [playing, setPlaying] = useState(false)
  useReveal()

  // Browsers only allow sound after a tap, so the welcome button starts it.
  const playMusic = useCallback(() => {
    audioRef.current.volume = 0.6
    audioRef.current.play().catch(() => {})
  }, [])

  const begin = () => {
    playMusic()
    document.getElementById('story').scrollIntoView()
  }

  return (
    <>
      <Galaxy burstRef={burstRef} />
      <audio
        ref={audioRef}
        src="/music.mp3"
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className={`music ${playing ? 'music--on' : ''}`}
        onClick={() => (playing ? audioRef.current.pause() : playMusic())}
        aria-label={playing ? 'Pause music' : 'Play music'}
      >
        <i /><i /><i />
      </button>

      <main>
        <Welcome onBegin={begin} />
        <Memories />
        <LoveLetter />
        <Reasons />
        <FinalSurprise onBurst={(x, y) => burstRef.current(x, y)} />
      </main>
    </>
  )
}
