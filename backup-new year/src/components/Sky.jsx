import { useEffect, useImperativeHandle, useRef } from 'react'

const COLORS = ['#b08fe4', '#e8aacb', '#f7e6f0', '#ffffff']
const FIRE = ['#ff8fc4', '#c9a2ff', '#ffd58a', '#ffffff', '#ff9e7d', '#9fc6ff']
const TAU = Math.PI * 2
const random = (min, max) => min + Math.random() * (max - min)
const pick = (list) => list[Math.floor(Math.random() * list.length)]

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

function drawRocket(ctx, rocket) {
  ctx.save()
  ctx.translate(rocket.x, rocket.y)
  ctx.rotate(rocket.angle)
  ctx.globalAlpha = 1
  ctx.fillStyle = '#f7e6f0'
  ctx.fillRect(3, 4, 1.5, 30) // stick
  ctx.fillStyle = rocket.color
  ctx.beginPath()
  ctx.roundRect(-5, -12, 10, 26, 2)
  ctx.fill()
  ctx.fillStyle = '#fff'
  ctx.fillRect(-5, -4, 10, 3)
  ctx.fillRect(-5, 4, 10, 3)
  ctx.fillStyle = '#ffd58a'
  ctx.beginPath()
  ctx.moveTo(-7, -12)
  ctx.lineTo(0, -25)
  ctx.lineTo(7, -12)
  ctx.fill()
  ctx.restore()
}

/**
 * The living sky, shared by the whole page:
 *  - back canvas:  stars, shooting stars, floating hearts
 *  - front canvas: sparkles, rockets, fireworks, heart explosion
 *
 * Through `ref`, other parts can call:
 *  rocket({ x, y, shape, onPop })   one rocket to a point on screen
 *  show(count)                      a fireworks show
 *  hearts(x, y)                     the big heart explosion
 *  pop(x, y)                        a small puff of hearts
 */
export default function Sky({ ref }) {
  const backRef = useRef(null)
  const frontRef = useRef(null)
  const engine = useRef({})

  useImperativeHandle(ref, () => ({
    rocket: (options) => engine.current.rocket(options),
    show: (count) => engine.current.show(count),
    hearts: (x, y) => engine.current.hearts(x, y),
    pop: (x, y) => engine.current.pop(x, y),
  }), [])

  useEffect(() => {
    const back = backRef.current.getContext('2d')
    const front = frontRef.current.getContext('2d')
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    let width, height, stars, floating, frame
    let sparks = []
    let rockets = []
    let comet = null
    let nextComet = 3
    let lastTime = performance.now()

    const newHeart = (y) => ({
      x: random(0, width), y, size: random(5, 13), speed: random(12, 30),
      sway: random(0, TAU), color: pick(COLORS.slice(0, 3)), alpha: random(0.12, 0.38),
    })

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
          x: random(0, width), y: random(0, Math.max(height, screen.height)),
          size: Math.random() < 0.08 ? random(1.4, 2.1) : random(0.4, 1.1),
          speed: random(0.6, 2.2), phase: random(0, TAU),
        }))
        floating = calm ? [] : Array.from({ length: width < 700 ? 10 : 20 }, () => newHeart(random(0, height)))
      }
      if (calm) drawBack(0, 0)
    }

    function drawBack(time, dt) {
      back.clearRect(0, 0, width, height)
      back.fillStyle = '#fff'
      for (const star of stars) {
        back.globalAlpha = 0.15 + (calm ? 0.55 : 0.4 + 0.4 * Math.sin(time * star.speed + star.phase))
        back.beginPath()
        back.arc(star.x, star.y, star.size, 0, TAU)
        back.fill()
      }
      floating.forEach((heart, i) => {
        heart.y -= heart.speed * dt
        heart.sway += dt
        if (heart.y < -20) floating[i] = newHeart(height + 20)
        back.globalAlpha = heart.alpha
        back.fillStyle = heart.color
        drawHeart(back, heart.x + Math.sin(heart.sway) * 14, heart.y, heart.size, Math.sin(heart.sway) * 0.25)
      })
      if (calm) return
      nextComet -= dt
      if (nextComet < 0) {
        comet = { x: random(width * 0.3, width * 1.1), y: random(0, height * 0.35), age: 0 }
        nextComet = random(5, 11)
      }
      if (comet && (comet.age += dt) < 0.9) {
        const x = comet.x - comet.age * 620
        const y = comet.y + comet.age * 260
        const tail = back.createLinearGradient(x, y, x + 130, y - 55)
        tail.addColorStop(0, '#fff')
        tail.addColorStop(1, '#ffffff00')
        back.globalAlpha = Math.sin((comet.age / 0.9) * Math.PI)
        back.strokeStyle = tail
        back.lineWidth = 1.8
        back.beginPath()
        back.moveTo(x, y)
        back.lineTo(x + 130, y - 55)
        back.stroke()
      }
    }

    function explode(x, y, shape = pick(['heart', 'ball', 'ring', 'willow'])) {
      const color = pick(FIRE)
      const second = pick(FIRE)
      const scale = Math.min(1.15, Math.max(0.72, width / 900))
      const count = shape === 'heart' ? 84 : 72
      sparks.push({ kind: 'flash', x, y, vx: 0, vy: 0, gravity: 0, drag: 0, size: 130 * scale, color, age: 0, life: 0.35 })
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * TAU
        let vx, vy
        if (shape === 'heart') {
          vx = 16 * Math.sin(angle) ** 3 * 19
          vy = -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle)) * 19
        } else {
          const speed = shape === 'ring' ? 290 : Math.sqrt(Math.random()) * 340
          vx = Math.cos(angle) * speed
          vy = Math.sin(angle) * speed
        }
        sparks.push({
          kind: 'streak', x, y, vx: vx * scale, vy: vy * scale,
          gravity: shape === 'willow' ? 130 : 60, drag: 1.5, size: random(1.6, 2.8),
          color: shape === 'willow' ? '#ffd58a' : i % 3 ? color : second,
          age: 0, life: shape === 'willow' ? random(1.8, 2.8) : random(1.2, 2),
        })
      }
    }

    function launch({ x = random(width * 0.12, width * 0.88), y = random(height * 0.12, height * 0.48), shape, onPop } = {}) {
      if (calm) return onPop?.()
      const startX = x + random(-70, 70)
      const startY = height + 30
      rockets.push({
        startX, startY, endX: x, endY: y, x: startX, y: startY,
        angle: Math.atan2(x - startX, startY - y), color: pick(['#ff8fc4', '#c9a2ff', '#e8aacb']),
        age: 0, life: random(0.95, 1.25), shape, onPop,
      })
    }

    function drawFront(dt) {
      front.clearRect(0, 0, width, height)

      rockets = rockets.filter((rocket) => {
        rocket.age += dt
        const t = Math.min(1, rocket.age / rocket.life)
        const eased = 1 - (1 - t) ** 2
        rocket.x = rocket.startX + (rocket.endX - rocket.startX) * eased
        rocket.y = rocket.startY + (rocket.endY - rocket.startY) * eased
        if (t === 1) {
          explode(rocket.x, rocket.y, rocket.shape)
          rocket.onPop?.()
          return false
        }
        for (let i = 0; i < 2; i++) {
          sparks.push({
            kind: 'streak', x: rocket.x + random(-2, 2), y: rocket.y + 16, vx: random(-22, 22), vy: random(60, 170),
            gravity: 60, drag: 1, size: random(1, 2.4), color: pick(['#ffd58a', '#ff9e7d', '#fff']), age: 0, life: random(0.3, 0.7),
          })
        }
        drawRocket(front, rocket)
        return true
      })

      sparks = sparks.filter((spark) => (spark.age += dt) < spark.life)
      front.globalCompositeOperation = 'lighter'
      front.lineCap = 'round'
      for (const spark of sparks) {
        if (spark.age < 0) continue // waiting for its turn
        spark.vy += spark.gravity * dt
        const slow = Math.max(0, 1 - spark.drag * dt)
        spark.vx *= slow
        spark.vy *= slow
        spark.x += spark.vx * dt
        spark.y += spark.vy * dt
        const left = 1 - spark.age / spark.life
        front.globalAlpha = Math.min(1, left * 1.6)
        front.fillStyle = spark.color
        if (spark.kind === 'streak') {
          front.strokeStyle = spark.color
          front.lineWidth = spark.size
          front.beginPath()
          front.moveTo(spark.x, spark.y)
          front.lineTo(spark.x - spark.vx * 0.07, spark.y - spark.vy * 0.07)
          front.stroke()
        } else if (spark.kind === 'flash') {
          const glow = front.createRadialGradient(spark.x, spark.y, 0, spark.x, spark.y, spark.size)
          glow.addColorStop(0, '#fff')
          glow.addColorStop(0.25, spark.color)
          glow.addColorStop(1, 'transparent')
          front.globalAlpha = left * 0.7
          front.fillStyle = glow
          front.fillRect(spark.x - spark.size, spark.y - spark.size, spark.size * 2, spark.size * 2)
        } else if (spark.kind === 'heart') {
          front.globalCompositeOperation = 'source-over'
          front.globalAlpha *= 0.25
          drawHeart(front, spark.x, spark.y, spark.size * 1.9, spark.angle) // soft glow
          front.globalAlpha *= 4
          drawHeart(front, spark.x, spark.y, spark.size, spark.angle)
          front.globalCompositeOperation = 'lighter'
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
      front.globalCompositeOperation = 'source-over'
    }

    function tick(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      drawBack(now / 1000, dt)
      drawFront(dt)
      frame = requestAnimationFrame(tick)
    }

    function sparkle(event) {
      if (sparks.length > 500) return
      for (let i = 0; i < 2; i++) {
        sparks.push({
          kind: 'star', x: event.clientX + random(-6, 6), y: event.clientY + random(-6, 6),
          vx: random(-25, 25), vy: random(-30, 15), gravity: 40, drag: 0.5,
          size: random(4, 10), color: pick(COLORS), age: 0, life: random(0.4, 0.9),
        })
      }
    }

    const timers = new Set()
    engine.current = {
      rocket: launch,
      show(count) {
        if (calm) return
        for (let i = 0; i < count; i++) {
          const timer = setTimeout(() => {
            timers.delete(timer)
            launch({ shape: i % 3 === 0 ? 'heart' : undefined })
          }, i * 330 + random(0, 180))
          timers.add(timer)
        }
      },
      pop(x, y) {
        if (calm) return
        for (let i = 0; i < 16; i++) {
          sparks.push({
            kind: i % 2 ? 'heart' : 'star', x, y, vx: random(-170, 170), vy: random(-230, 40),
            gravity: 200, drag: 1.4, size: random(4, 9), angle: random(-0.6, 0.6),
            color: pick(COLORS), age: 0, life: random(0.7, 1.4),
          })
        }
      },
      hearts(x, y) {
        if (calm) return
        for (let wave = 0; wave < 3; wave++) {
          for (let i = 0; i < 70; i++) {
            const angle = random(0, TAU)
            const speed = random(120, 900)
            sparks.push({
              kind: i % 4 ? 'heart' : 'star', x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 120,
              gravity: 170, drag: 1.5, size: random(5, 17), angle: random(-0.6, 0.6),
              color: pick(COLORS), age: -wave * 0.35, life: random(1.6, 3.4),
            })
          }
        }
      },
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
      timers.forEach(clearTimeout)
      removeEventListener('resize', resize)
      removeEventListener('pointermove', sparkle)
      removeEventListener('pointerdown', sparkle)
    }
  }, [])

  return (
    <>
      <div className="nebula" aria-hidden="true" />
      <canvas ref={backRef} className="sky sky--back" aria-hidden="true" />
      <canvas ref={frontRef} className="sky sky--front" aria-hidden="true" />
    </>
  )
}
