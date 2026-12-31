// Welcome screen + "Our story"

const STORY = [
  'Out of all the stars in this endless universe, somehow my eyes found you.',
  'And now even the ordinary days feel a little more magical, because you’re in them.',
  'You’re not just someone I met. You’re someone I’m genuinely happy I got to know.',
]

// Stars of the heart constellation, in drawing order
const HEART = [
  [150, 88], [122, 48], [80, 36], [42, 62], [38, 108], [66, 156], [108, 200],
  [150, 238], [192, 200], [234, 156], [262, 108], [258, 62], [220, 36], [178, 48],
]

export default function Welcome({ onBegin }) {
  return (
    <>
      <section className="welcome" id="welcome">
        <svg className="constellation" viewBox="0 0 300 270" aria-hidden="true">
          <path pathLength="1" d={`M${HEART.map((p) => p.join(' ')).join('L')}Z`} />
          {HEART.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 2.6} style={{ '--i': i }} />
          ))}
        </svg>
        <div className="welcome__words">
          <h1>
            Welcome to <em>Monie’s</em> Universe
          </h1>
          <p>Somewhere in this sky, I saved a place that belongs only to you.</p>
          <button type="button" className="button" onClick={onBegin}>
            Step inside
          </button>
          <small>Turn your sound on</small>
        </div>
      </section>

      <section className="story" id="story">
        <h2 data-reveal>How our journey started</h2>
        <svg className="orbits" viewBox="0 0 320 130" aria-hidden="true" data-reveal>
          <path pathLength="1" d="M6 14C80 10 70 116 160 66" />
          <path pathLength="1" d="M314 118C240 122 250 14 160 66" />
          <path className="orbits__heart" d="M160 84c-20-14-24-22-24-28a11 11 0 0 1 24-4 11 11 0 0 1 24 4c0 6-4 14-24 28Z" />
        </svg>
        {STORY.map((line) => (
          <p key={line} data-reveal>{line}</p>
        ))}
        <a className="next" href="#memories">See us in 2026</a>
      </section>
    </>
  )
}
