import { useMemo, useState } from 'react'
import { GAMES, FINALE } from '../content/words.js'
import { SURPRISE } from '../content/photos.js'

function Quiz({ game, onComplete }) {
  const [question, setQuestion] = useState(0)
  const [picked, setPicked] = useState(null)
  const item = game.questions[question]
  const done = question === game.questions.length - 1 && picked !== null
  return (
    <div className="challenge quiz" key={question}>
      <div className="challenge__meta">QUESTION {String(question + 1).padStart(2, '0')} / {String(game.questions.length).padStart(2, '0')}</div>
      <h3>{item.prompt}</h3>
      <div className="answer-list">
        {item.options.map((option, i) => (
          <button className={`answer ${picked === i ? (i === item.answer ? 'answer--right' : 'answer--wrong') : ''}`} type="button" key={option} disabled={picked !== null} onClick={() => setPicked(i)}>
            <span className="answer__letter">{String.fromCharCode(65 + i)}</span>{option}
          </button>
        ))}
      </div>
      {picked !== null && <div className="feedback" role="status"><span>{picked === item.answer ? 'That’s it.' : 'A little hint for next time:'}</span> {item.note}</div>}
      {picked !== null && <button className="button button--small" type="button" onClick={() => done ? onComplete() : (setQuestion(question + 1), setPicked(null))}>{done ? 'Lovely. Keep going' : 'Next question'} <span aria-hidden="true">→</span></button>}
    </div>
  )
}

function MemoryGame({ game, onComplete }) {
  const cards = useMemo(() => {
    const entries = game.pairs.flatMap(([a, b], pair) => [{ text: a, pair }, { text: b, pair }])
    return entries.sort(() => Math.random() - 0.5)
  }, [game])
  const [open, setOpen] = useState([])
  const [matched, setMatched] = useState([])
  const [locked, setLocked] = useState(false)
  const choose = (index) => {
    if (locked || open.includes(index) || matched.includes(cards[index].pair)) return
    if (!open.length) return setOpen([index])
    const first = open[0]
    setOpen([first, index])
    if (cards[first].pair === cards[index].pair) {
      const next = [...matched, cards[index].pair]
      setMatched(next)
      setLocked(true)
      setTimeout(() => { setOpen([]); setLocked(false) }, 650)
      return
    }
    setLocked(true)
    setTimeout(() => { setOpen([]); setLocked(false) }, 850)
  }
  const done = matched.length === game.pairs.length
  return (
    <div className="challenge memory-game">
      <p className="challenge__instruction">Turn over two cards and find all three pairs.</p>
      <div className="memory-grid" aria-label="Six cards to match">
        {cards.map((card, i) => {
          const visible = open.includes(i) || matched.includes(card.pair)
          return <button type="button" key={`${card.text}-${i}`} className={`memory-card ${visible ? 'memory-card--open' : ''} ${matched.includes(card.pair) ? 'memory-card--matched' : ''}`} onClick={() => choose(i)} aria-label={visible ? card.text : `Hidden card ${i + 1}`} aria-pressed={visible}><span>{visible ? card.text : '♥'}</span></button>
        })}
      </div>
      <p className="memory-count" aria-live="polite">{matched.length} of {game.pairs.length} pairs found</p>
      {done && <button type="button" className="button button--small" onClick={onComplete}>Every piece found <span aria-hidden="true">→</span></button>}
    </div>
  )
}

function Choice({ game, onComplete }) {
  const [chosen, setChosen] = useState(null)
  return <div className="challenge">
    <div className="choice-grid">{game.options.map((option, i) => <button type="button" key={option.title} className={`choice-card ${chosen === i ? 'choice-card--selected' : ''}`} onClick={() => setChosen(i)}><span className="choice-card__number">0{i + 1}</span><strong>{option.title}</strong><span>{option.detail}</span><i aria-hidden="true">↗</i></button>)}</div>
    {chosen !== null && <div className="feedback" role="status">{game.options[chosen].result}</div>}
    {chosen !== null && <button type="button" className="button button--small" onClick={onComplete}>Save that plan <span aria-hidden="true">→</span></button>}
  </div>
}

function Comfort({ game, onComplete }) {
  const [chosen, setChosen] = useState(null)
  const copy = chosen === 0
    ? 'If you want a hug, it’s yours. If you change your mind, that’s okay too.'
    : chosen === 1
      ? 'I can listen without trying to fix everything. You can be yourself around me, exactly as you are today.'
      : 'Take all the quiet you need. I’ll be here when you want company, and I’ll respect the space until then.'
  return <div className="challenge">
    <div className="comfort-options">{game.options.map((option, i) => <button type="button" key={option.title} className={`comfort-option ${chosen === i ? 'comfort-option--selected' : ''}`} onClick={() => setChosen(i)}><span className="comfort-option__icon">{['♡', '✳', '☾'][i]}</span><strong>{option.title}</strong><small>{option.detail}</small></button>)}</div>
    {chosen !== null && <div className="comfort-note" role="status"><span>Hey Monie ❤️</span><p>I know today isn’t easy, and I wish I could take away all your discomfort.</p><p>You don’t have to pretend to be happy around me. You can be yourself, whether you’re smiling, annoyed, tired, or simply not in the mood to talk.</p><p>{copy}</p><p>Take your time, get some rest, and let me take care of you whenever you need me.</p><p>You deserve all the love, patience, and happiness in the world.</p><span className="comfort-note__sign">I love you, Nannu. ❤️</span></div>}
    {chosen !== null && <button type="button" className="button button--small" onClick={onComplete}>Keep this close <span aria-hidden="true">→</span></button>}
  </div>
}

function Letters({ game, onComplete }) {
  const [opened, setOpened] = useState([])
  const all = opened.length === game.letters.length
  return <div className="challenge letters-game">
    <div className="letter-tabs" role="group" aria-label="Letters from Abhie">{game.letters.map((letter, i) => <button type="button" key={letter.title} className={`letter-tab ${opened.includes(i) ? 'letter-tab--opened' : ''}`} aria-pressed={opened.includes(i)} onClick={() => setOpened(opened.includes(i) ? opened : [...opened, i])}><span>0{i + 1}</span>{letter.title}</button>)}</div>
    {opened.length > 0 && <article className="letter-paper" key={opened[opened.length - 1]}><p>{game.letters[opened[opened.length - 1]].body}</p></article>}
    <p className="memory-count" aria-live="polite">{opened.length} of {game.letters.length} letters opened</p>
    {all && <button type="button" className="button button--small" onClick={onComplete}>One last thing <span aria-hidden="true">→</span></button>}
  </div>
}

function FinalQuestion({ game, onYes }) {
  const [answer, setAnswer] = useState(null)
  return <div className="challenge final-question">
    <div className="final-question__ornament" aria-hidden="true">✳</div>
    <h3>{game.question}</h3>
    <div className="final-question__buttons">{game.options.map((option) => <button type="button" key={option} className={`button final-answer ${answer === option ? 'final-answer--chosen' : ''}`} onClick={() => { setAnswer(option); onYes(option) }}>{option}</button>)}</div>
  </div>
}

function Finale({ answer, onReplay }) {
  return <section className="finale-screen" aria-live="polite">
    <div className="finale-screen__halo" aria-hidden="true"><span>♥</span></div>
    <p className="eyebrow">{answer}</p>
    <h2>{FINALE.title}</h2>
    <img className="finale-screen__photo" src={SURPRISE.src} alt={SURPRISE.alt} />
    <div className="finale-screen__copy">{FINALE.lines.map((line, i) => <p key={line} style={{ '--delay': `${i * 180}ms` }}>{line}</p>)}</div>
    <p className="finale-screen__sign">{FINALE.sign}</p>
    <button type="button" className="button button--small finale-screen__replay" onClick={onReplay}>Play our little game again <span aria-hidden="true">↺</span></button>
  </section>
}

function Stage({ game, onComplete, onFinal }) {
  if (game.type === 'quiz') return <Quiz game={game} onComplete={onComplete} />
  if (game.type === 'memory') return <MemoryGame game={game} onComplete={onComplete} />
  if (game.type === 'choice') return <Choice game={game} onComplete={onComplete} />
  if (game.type === 'comfort') return <Comfort game={game} onComplete={onComplete} />
  if (game.type === 'letters') return <Letters game={game} onComplete={onComplete} />
  return <FinalQuestion game={game} onYes={onFinal} />
}

export default function Experience({ started, sky }) {
  const [step, setStep] = useState(0)
  const [answer, setAnswer] = useState('')
  const [complete, setComplete] = useState(false)
  const game = GAMES[step]
  const move = (next) => {
    setStep(next)
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    if (next > step) sky.current?.show(3)
  }
  if (!started) return null
  if (complete) return <Finale answer={answer} onReplay={() => { setComplete(false); setStep(0); window.setTimeout(() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }), 80) }} />
  return <section className="experience" id="experience" aria-labelledby="game-title">
    <div className="experience__top"><div><span className="eyebrow">THE MONIE EXPERIENCE</span><p className="experience__chapter">A little collection of us</p></div><span className="experience__count">{String(step + 1).padStart(2, '0')} <i>/</i> {String(GAMES.length).padStart(2, '0')}</span></div>
    <div className="progress-track" role="progressbar" aria-label="Game progress" aria-valuemin={1} aria-valuemax={GAMES.length} aria-valuenow={step + 1}><span style={{ width: `${((step + 1) / GAMES.length) * 100}%` }} /></div>
    <article className="game-panel" key={game.id}>
      <div className="game-panel__heading"><span className="game-panel__number">{game.number}</span><div><p className="eyebrow">A GAME FOR TWO (EVEN IF I’M NOT THERE)</p><h2 id="game-title">{game.title}</h2><p className="game-panel__subtitle">{game.subtitle}</p></div></div>
      <Stage key={game.id} game={game} onComplete={() => step < GAMES.length - 1 && move(step + 1)} onFinal={(value) => { setAnswer(value); setComplete(true); sky.current?.hearts(innerWidth / 2, innerHeight / 2); window.setTimeout(() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }), 80) }} />
    </article>
    <div className="experience__nav"><button type="button" className="text-button" disabled={step === 0} onClick={() => move(step - 1)}>← Previous</button><span>Made with love, Abhie</span><button type="button" className="text-button" disabled={step === GAMES.length - 1} onClick={() => move(step + 1)}>Skip this one →</button></div>
  </section>
}
