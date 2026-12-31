import { useState } from 'react'
import surprisePhoto from '../images/photo1.jpeg'

const MESSAGE = [
  'Monie, if 2026 had a highlight, it was you.',
  'And if 2027 gives me another chance to make memories, I want every beautiful moment to have you in it.',
  'You are not just part of my story. You’re my favourite part.',
]

export default function FinalSurprise({ onBurst }) {
  const [revealed, setRevealed] = useState(false)

  const explode = (event) => {
    const box = event.currentTarget.getBoundingClientRect()
    onBurst(box.left + box.width / 2, box.top + box.height / 2)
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
          <span>My heart is yours. Tap it.</span>
        </button>
      ) : (
        <>
          <img src={surprisePhoto} alt="Abhi and Monie, with Monie leaning on Abhi’s shoulder" />
          <div className="finale__words" role="status">
            {MESSAGE.map((line, i) => (
              <p key={line} style={{ '--i': i }}>{line}</p>
            ))}
            <p className="finale__love" style={{ '--i': 3 }}>I love you, Nannu. ❤️</p>
            <p className="finale__sign" style={{ '--i': 4 }}>Forever your Abhi.</p>
          </div>
        </>
      )}
    </section>
  )
}
