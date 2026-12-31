import { useState } from 'react'
import { SURPRISE } from '../content/photos.js'
import { FINALE } from '../content/words.js'

export default function FinalSurprise({ sky }) {
  const [revealed, setRevealed] = useState(false)

  const explode = (event) => {
    const box = event.currentTarget.getBoundingClientRect()
    sky.current.hearts(box.left + box.width / 2, box.top + box.height / 2)
    sky.current.show(12)
    document.getElementById('surprise').scrollIntoView()
    setRevealed(true)
  }

  return (
    <section className={`finale ${revealed ? 'finale--revealed' : ''}`} id="surprise">
      {!revealed ? (
        <button type="button" className="big-heart" onClick={explode}>
          <svg viewBox="0 0 100 92" aria-hidden="true">
            <path d="M50 88C18 62 4 46 4 27A23 23 0 0 1 50 20 23 23 0 0 1 96 27C96 46 82 62 50 88Z" />
          </svg>
          <span>{FINALE.tap}</span>
        </button>
      ) : (
        <>
          <img src={SURPRISE.src} alt={SURPRISE.alt} />
          <div className="finale__words" role="status">
            {FINALE.lines.map((line, i) => (
              <p key={line} style={{ '--i': i }}>{line}</p>
            ))}
            <p className="finale__wish" style={{ '--i': 3 }}>{FINALE.wish}</p>
            <p className="finale__love" style={{ '--i': 4 }}>{FINALE.love}</p>
            <p className="finale__sign" style={{ '--i': 5 }}>{FINALE.sign}</p>
          </div>
        </>
      )}
    </section>
  )
}
