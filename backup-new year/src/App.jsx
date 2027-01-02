import { useCallback, useEffect, useRef, useState } from 'react'
import Sky from './components/Sky.jsx'
import Welcome from './components/Welcome.jsx'
import Memories from './components/Memories.jsx'
import LoveLetter from './components/LoveLetter.jsx'
import Reasons from './components/Reasons.jsx'
import Promises from './components/Promises.jsx'
import NewYear from './components/NewYear.jsx'
import FinalSurprise from './components/FinalSurprise.jsx'

/** Marks every [data-reveal] element as seen when it scrolls in; App.css animates it. */
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.dataset.seen = ''
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.2 },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export default function App() {
  const audioRef = useRef(null)
  const sky = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [midnight, setMidnight] = useState(false)
  useReveal()

  // Browsers only allow sound after a tap, so the welcome button starts it.
  const playMusic = () => {
    audioRef.current.volume = 0.7
    audioRef.current.play().catch(() => {})
  }

  const begin = () => {
    playMusic()
    sky.current.show(6)
    // Let the first rockets fly before moving on
    setTimeout(() => {
      if (scrollY < innerHeight / 3) document.getElementById('story').scrollIntoView()
    }, 2600)
  }

  // If the page is open when 2027 arrives, wherever Monie is on it
  const celebrate = useCallback(() => {
    setMidnight(true)
    sky.current.show(24)
    setTimeout(() => setMidnight(false), 9000)
  }, [])

  return (
    <>
      <Sky ref={sky} />
      <audio
        ref={audioRef}
        src="/chand-mera-dil.mp3"
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className={`music ${playing ? 'music--on' : ''}`}
        onClick={() => (playing ? audioRef.current.pause() : playMusic())}
        aria-label={playing ? 'Pause Chand Mera Dil' : 'Play Chand Mera Dil'}
      >
        <i /><i /><i />
      </button>

      <main>
        <Welcome onBegin={begin} onMidnight={celebrate} />
        <Memories />
        <LoveLetter />
        <Reasons />
        <Promises sky={sky} />
        <NewYear sky={sky} />
        <FinalSurprise sky={sky} />
      </main>

      {midnight && (
        <div className="midnight" role="status">
          <strong>It’s 2027!</strong>
          <span>Happy New Year, Monie</span>
        </div>
      )}
    </>
  )
}
