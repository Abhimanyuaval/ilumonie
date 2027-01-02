import { useRef } from 'react'
import { HER, HIMACHAL, MEMORIES } from '../content/photos.js'

function Polaroids({ photos }) {
  return (
    <div className="polaroids">
      {photos.map(({ src, alt, caption, wide }) => (
        <div className="polaroid-slot" key={src} data-reveal>
          <figure className={`polaroid ${wide ? 'polaroid--wide' : ''}`}>
            <img src={src} alt={alt} loading="lazy" />
            <figcaption>{caption}</figcaption>
          </figure>
        </div>
      ))}
    </div>
  )
}

export default function Memories() {
  const reel = useRef(null)
  const slide = (direction) => {
    const step = reel.current.firstElementChild.offsetWidth + 20
    reel.current.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <>
      <section className="memories" id="memories">
        <h2 data-reveal>{MEMORIES.title}</h2>
        <Polaroids photos={MEMORIES.photos} />
        <a className="next" href="#himachal">Now, the mountains</a>
      </section>

      <section className="himachal" id="himachal">
        <h2 data-reveal>{HIMACHAL.title}</h2>
        <p className="lead" data-reveal>{HIMACHAL.line}</p>
        <Polaroids photos={HIMACHAL.photos} />
        <a className="next" href="#her">Someone special is next</a>
        <svg className="mountains" viewBox="0 0 1200 320" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 210 150 90l90 70L400 20l150 150 90-60 170 110L960 60l130 110 110-60v210H0Z" />
          <path d="m0 260 130-80 120 70 170-120 150 120 130-70 160 90 150-110 190 110v50H0Z" />
        </svg>
      </section>

      <section className="her" id="her">
        <h2 data-reveal>{HER.title}</h2>
        <p className="lead" data-reveal>{HER.line}</p>
        <div className="reel" ref={reel} tabIndex={0} role="group" aria-label="Photos of Monie, swipe sideways">
          {HER.photos.map(({ src, alt, caption }) => (
            <figure key={src}>
              <img src={src} alt={alt} loading="lazy" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="reel__buttons">
          <button type="button" onClick={() => slide(-1)} aria-label="Previous photo">←</button>
          <button type="button" onClick={() => slide(1)} aria-label="Next photo">→</button>
        </div>
        <a className="next" href="#letter">I wrote you something</a>
      </section>
    </>
  )
}
