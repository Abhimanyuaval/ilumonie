import { useEffect, useRef, useState } from 'react'

// Your letter: one line here is one paragraph on the page.
const LETTER = [
  'There is something I really want you to know.',
  'You’re not my rebound. You’re not someone who came into my life just to fill an empty space.',
  'You’re genuinely special to me.',
  'I don’t know how you do it but you have this beautiful way of making my ordinary days feel extraordinary. You bring a smile to my face even when I have had the longest or worst day.',
  'You make me feel things that I cannot always put into words.',
  'I know I’m not perfect. Sometimes I behave silly, sometimes I overthink and sometimes my mood gets the better of me. I’m genuinely sorry for every moment when my behaviour has made you feel bad or less appreciated.',
  'I never want my actions to make you question your importance in my life.',
  'I don’t want you to feel that you have to compete with anyone or prove anything to me.',
  'I want to understand you, support you, respect you and make you feel safe being yourself.',
  'I love your smile, your little tantrums, your craziness, your beautiful heart and all those little things that make you YOU.',
  'And honestly, I love how you make me feel special without even trying.',
  'I don’t know what tomorrow holds, but I know that what I feel for you is genuine.',
  'I don’t want to just tell you that you’re special. I want to show you through my actions every single day.',
  'Thank you for being you. Thank you for bringing so much light into my life.',
  'And Monie…',
]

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
      <h2 data-reveal>What my heart wanted to say in Kufri</h2>

      {stage !== 'open' ? (
        <button
          type="button"
          className={`envelope ${stage === 'opening' ? 'envelope--opening' : ''}`}
          onClick={() => setStage('opening')}
          disabled={stage === 'opening'}
        >
          <span className="envelope__art" aria-hidden="true">
            <span className="envelope__back" />
            <span className="envelope__note">Dear Monie,</span>
            <span className="envelope__front" />
            <span className="envelope__flap" />
            <span className="envelope__seal">♥</span>
          </span>
          <span className="envelope__hint">Tap to open your letter</span>
        </button>
      ) : (
        <article className="paper" ref={paperRef} tabIndex={-1} aria-label="Letter to Monie">
          <h3>Dear Monie,</h3>
          {LETTER.map((line, i) => (
            <p key={line} style={{ '--i': i }}>{line}</p>
          ))}
          <p className="paper__love">I love you.</p>
          <p>Always a little more than yesterday.</p>
          <p className="paper__sign">Forever your Abhi</p>
        </article>
      )}

      <a className="next" href="#reasons">And the reasons why</a>
    </section>
  )
}
