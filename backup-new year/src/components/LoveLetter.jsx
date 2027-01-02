import { useEffect, useRef, useState } from 'react'
import { LETTER_PHOTO } from '../content/photos.js'
import { LETTER } from '../content/words.js'

export default function LoveLetter() {
  const [stage, setStage] = useState('sealed') // sealed -> opening -> open
  const paperRef = useRef(null)

  useEffect(() => {
    if (stage === 'opening') {
      const timer = setTimeout(() => setStage('open'), 1900)
      return () => clearTimeout(timer)
    }
    if (stage === 'open') paperRef.current.focus({ preventScroll: true })
  }, [stage])

  return (
    <section className="letter" id="letter">
      <h2 data-reveal>{LETTER.title}</h2>

      {stage !== 'open' ? (
        <button
          type="button"
          className={`envelope ${stage === 'opening' ? 'envelope--opening' : ''}`}
          onClick={() => setStage('opening')}
          disabled={stage === 'opening'}
        >
          <span className="envelope__art" aria-hidden="true">
            <span className="envelope__back" />
            <span className="envelope__note">{LETTER.hello}</span>
            <span className="envelope__front" />
            <span className="envelope__flap" />
            <span className="envelope__seal">♥</span>
          </span>
          <span className="envelope__hint">Tap to open your letter</span>
        </button>
      ) : (
        <article className="paper" ref={paperRef} tabIndex={-1} aria-label="Letter to Monie">
          <img src={LETTER_PHOTO.src} alt={LETTER_PHOTO.alt} />
          <h3>{LETTER.hello}</h3>
          {LETTER.lines.map((line, i) => (
            <p key={line} style={{ '--i': i }}>{line}</p>
          ))}
          <p className="paper__love">{LETTER.love}</p>
          <p>{LETTER.after}</p>
          <p className="paper__sign">{LETTER.sign}</p>
        </article>
      )}

      <a className="next" href="#reasons">There’s more</a>
    </section>
  )
}
