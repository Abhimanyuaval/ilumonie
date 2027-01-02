import { useState } from 'react'
import { PROMISES } from '../content/words.js'

const { list } = PROMISES

/** Tapping a promise lights its star. When all are lit, the sky celebrates. */
export default function Promises({ sky }) {
  const [kept, setKept] = useState([])
  const all = kept.length === list.length

  const keep = (event, title) => {
    if (kept.includes(title)) return
    const star = event.currentTarget.getBoundingClientRect()
    sky.current.pop(star.left + 14, star.top + 18)
    setKept([...kept, title])
    if (kept.length + 1 === list.length) sky.current.show(9)
  }

  return (
    <section className="promises" id="promises">
      <h2 data-reveal>{PROMISES.title}</h2>
      <p className="lead" data-reveal>{PROMISES.line}</p>
      <ul>
        {list.map(([title, text]) => (
          <li key={title} data-reveal>
            <button type="button" aria-pressed={kept.includes(title)} onClick={(event) => keep(event, title)}>
              <strong>{title}</strong>
              <span>{text}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className={`promises__count ${all ? 'promises__count--all' : ''}`} key={String(all)} role="status">
        {all ? PROMISES.done : `${kept.length} of ${list.length} in your hands`}
      </p>
      <a className="next" href="#new-year">Now look up</a>
    </section>
  )
}
