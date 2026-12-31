import { useEffect, useRef, useState } from 'react'
import { NEW_YEAR } from '../content/words.js'

/** 2026 rolls over to 2027, then every rocket pops open a wish. */
export default function NewYear({ sky }) {
  const yearRef = useRef(null)
  const [rolled, setRolled] = useState(false)
  const [flying, setFlying] = useState(false)
  const [opened, setOpened] = useState(0) // how many wishes have popped so far
  const { wishes } = NEW_YEAR

  useEffect(() => {
    let timer
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        setRolled(true)
        timer = setTimeout(() => sky.current.show(7), 900)
      },
      { threshold: 1 },
    )
    observer.observe(yearRef.current)
    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [sky])

  const launchWish = () => {
    setFlying(true)
    const next = (opened % wishes.length) + 1
    const box = yearRef.current.getBoundingClientRect()
    sky.current.rocket({
      x: innerWidth / 2,
      y: Math.max(90, box.bottom + 90),
      shape: 'heart',
      onPop: () => {
        setFlying(false)
        setOpened(next)
        if (next === wishes.length) sky.current.show(10)
      },
    })
  }

  // Tapping empty sky sends a rocket exactly there
  const launchAnywhere = (event) => {
    if (event.target.closest('button, a')) return
    sky.current.rocket({ x: event.clientX, y: event.clientY })
  }

  return (
    <section className="new-year" id="new-year" onClick={launchAnywhere}>
      <h2 ref={yearRef} className={`year ${rolled ? 'year--rolled' : ''}`} aria-label="2027">
        <span aria-hidden="true">202</span>
        <span className="year__digit" aria-hidden="true"><i>6</i><i>7</i></span>
      </h2>

      <div className="wish" aria-live="polite">
        {opened === 0 ? (
          <p className="wish__intro">{NEW_YEAR.line}</p>
        ) : (
          <p className="wish__card" key={opened}>{wishes[opened - 1]}</p>
        )}
      </div>

      <button type="button" className="button" onClick={launchWish} disabled={flying}>
        {opened === 0 ? 'Launch a wish' : opened === wishes.length ? 'Launch them again' : 'Launch another wish'}
      </button>
      <p className="hint">{opened ? `Wish ${opened} of ${wishes.length}` : 'You can tap anywhere in the sky too'}</p>
      <a className="next" href="#surprise">One last thing</a>
    </section>
  )
}
