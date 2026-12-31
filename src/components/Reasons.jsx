import { useState } from 'react'
import { REASONS } from '../content/words.js'

const { cards } = REASONS

export default function Reasons() {
  const [index, setIndex] = useState(0)
  const last = index === cards.length - 1

  return (
    <section className="reasons" id="reasons">
      <h2 data-reveal>{REASONS.title}</h2>
      <button
        type="button"
        className="deck"
        data-reveal
        onClick={() => setIndex(last ? 0 : index + 1)}
      >
        {/* key restarts the card animation on every tap */}
        <span className="deck__card" key={index} aria-live="polite">{cards[index]}</span>
      </button>
      <div className="deck__hearts" role="img" aria-label={`Reason ${index + 1} of ${cards.length}`}>
        {cards.map((reason, i) => (
          <span key={reason} className={i <= index ? 'is-lit' : ''}>♥</span>
        ))}
      </div>
      <p className="hint">{last ? 'I could go on forever. Tap to start again.' : 'Tap the card for another one'}</p>
      <a className="next" href="#promises">And my promises</a>
    </section>
  )
}
