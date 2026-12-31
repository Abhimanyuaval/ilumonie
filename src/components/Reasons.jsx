import { useState } from 'react'

// "Why Abhi loves Monie" + "2027"

const REASONS = [
  'Your smile can fix my worst days.',
  'Your little tantrums are so you.',
  'I love listening to your random stories.',
  'You make me feel wanted and special.',
  'You’re beautiful even when you don’t realise it.',
  'Your presence makes everything better.',
  'I love the little things you do without noticing.',
  'I’m grateful that you’re part of my life.',
]

const PROMISES = [
  ['More mountains', 'Another trip, another cold morning, the same warm hand.'],
  ['More listening', 'To understand you first, and react later.'],
  ['A safe place', 'Where you can always be completely yourself.'],
  ['Real effort', 'Showing you that you’re special, not only saying it.'],
]

export default function Reasons() {
  const [index, setIndex] = useState(0)
  const last = index === REASONS.length - 1

  return (
    <>
      <section className="reasons" id="reasons">
        <h2 data-reveal>Why Abhi loves Monie</h2>
        <button
          type="button"
          className="deck"
          data-reveal
          onClick={() => setIndex(last ? 0 : index + 1)}
        >
          {/* key restarts the card animation on every tap */}
          <span className="deck__card" key={index} aria-live="polite">{REASONS[index]}</span>
        </button>
        <div className="deck__hearts" role="img" aria-label={`Reason ${index + 1} of ${REASONS.length}`}>
          {REASONS.map((reason, i) => (
            <span key={reason} className={i <= index ? 'is-lit' : ''}>♥</span>
          ))}
        </div>
        <p className="hint">{last ? 'I could go on forever. Tap to start again.' : 'Tap the card for another one'}</p>
        <a className="next" href="#dreams">What comes next</a>
      </section>

      <section className="dreams" id="dreams">
        <h2 data-reveal>2027, with you</h2>
        <p className="lead" data-reveal>Our dreams, and my promises.</p>
        <ul>
          {PROMISES.map(([title, text]) => (
            <li key={title} data-reveal>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <a className="next" href="#surprise">One last thing</a>
      </section>
    </>
  )
}
