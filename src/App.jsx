import { useRef, useState } from 'react'
import Sky from './components/Sky.jsx'
import Experience from './components/Experience.jsx'
import { INTRO } from './content/words.js'
import { STORY, HIMACHAL, HER } from './content/photos.js'

const gallery = [STORY[0], HIMACHAL.photos[1], STORY[1], HER.photos[0]]

function App() {
  const audioRef = useRef(null)
  const sky = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)

  const begin = () => {
    audioRef.current.volume = 0.52
    audioRef.current.play().catch(() => {})
    setStarted(true)
    sky.current?.show(5)
    window.setTimeout(() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }), 120)
  }
  const toggleMusic = () => {
    if (playing) audioRef.current.pause()
    else audioRef.current.play().catch(() => {})
  }

  return <>
    <Sky ref={sky} />
    <audio ref={audioRef} src="/chand-mera-dil.mp3" loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    <button type="button" className={`music-toggle ${playing ? 'music-toggle--on' : ''}`} onClick={toggleMusic} aria-label={playing ? 'Pause music' : 'Play music'} aria-pressed={playing}><span /><span /><span /></button>

    <main>
      <section className="cover" id="top">
        <div className="cover__copy">
          <a className="wordmark" href="#top"><span className="wordmark__mark">m.</span> THE MONIE EXPERIENCE</a>
          <p className="eyebrow cover__eyebrow">{INTRO.eyebrow}</p>
          <h1>{INTRO.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h1>
          <div className="cover__message">{INTRO.paragraphs.map((line) => <p key={line}>{line}</p>)}<p className="cover__sign">{INTRO.sign} <span>♥</span></p></div>
          <button type="button" className="button cover__button" onClick={begin} disabled={started}>{started ? 'Our adventure is open' : INTRO.button}<span aria-hidden="true">↗</span></button>
          <span className="cover__note">A tiny love game, with a very big soft spot for you.</span>
        </div>
        <div className="cover__art" aria-label="A collage of our favourite memories">
          <div className="cover__orbit cover__orbit--one" /><div className="cover__orbit cover__orbit--two" />
          <figure className="cover-photo cover-photo--main"><img src={gallery[0].src} alt={gallery[0].alt} fetchPriority="high" /><figcaption>our little universe</figcaption></figure>
          <figure className="cover-photo cover-photo--small"><img src={gallery[1].src} alt={gallery[1].alt} /><figcaption>the best days</figcaption></figure>
          <div className="cover__seal" aria-hidden="true"><span>♥</span><small>for you</small></div>
          <p className="cover__date">A note from Abhie <i>✳</i> just because</p>
        </div>
        <a className="scroll-cue" href="#memories" aria-label="Scroll to our memories"><span>↓</span></a>
      </section>

      <section className="memory-intro" id="memories">
        <div className="memory-intro__heading"><p className="eyebrow">BEFORE WE PLAY</p><h2>Some favourite<br /><em>little things.</em></h2><p>Five days in the mountains. Long drives. Your face when the food arrives. The kind of memories that keep feeling warm.</p></div>
        <div className="memory-gallery">{gallery.slice(1).map((photo, i) => <figure className={`memory-photo memory-photo--${i + 1}`} key={photo.src}><img src={photo.src} alt={photo.alt} loading="lazy" /><figcaption><span>0{i + 1}</span>{photo.caption}</figcaption></figure>)}</div>
      </section>

      <div className="journey-intro"><span className="eyebrow">THE LITTLE GAMES</span><h2>Let’s make a few<br /><em>more memories.</em></h2><p>There are eight little stops. Take your time, pick what feels right, and keep a piece of each one.</p></div>
      <Experience started={started} sky={sky} />
    </main>
    <footer className="footer"><a className="wordmark" href="#top"><span className="wordmark__mark">m.</span> THE MONIE EXPERIENCE</a><p>Made for Monie, with love by Abhie. <span>♥</span></p><a href="#top" className="back-top">Back to the beginning ↑</a></footer>
  </>
}

export default App
