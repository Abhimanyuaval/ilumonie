// "2026 memories" + "Himachal trip"
// To add a photo: put it in src/images/ and add one line to a list below.

// Finds every photo in src/images/, so new ones need no import line
const IMAGES = import.meta.glob('../images/*.jpeg', { eager: true, import: 'default' })

const MEMORIES = [
  { photo: 'photo2', alt: 'The two of us beside a Christmas tree', caption: 'The tree was pretty. You were prettier.' },
  { photo: 'photo7', alt: 'Monie resting on Abhi’s shoulder at night', caption: 'Your place, right here on my shoulder', wide: true },
  { photo: 'photo3', alt: 'A mirror photo, both of us in black', caption: 'Us, matching in black' },
]

const HIMACHAL = [
  { photo: 'photo6', alt: 'The two of us in front of tall pine trees', caption: 'Blue sky, tall trees, you' },
  { photo: 'photo5', alt: 'A selfie on a mountain road', caption: 'My favourite view wasn’t the valley', wide: true },
  { photo: 'photo4', alt: 'Cheek to cheek in the forest', caption: 'Too close to feel the cold' },
]

function Polaroids({ photos }) {
  return (
    <div className="polaroids">
      {photos.map(({ photo, alt, caption, wide }) => (
        <div className="polaroid-slot" key={photo} data-reveal>
          <figure className={`polaroid ${wide ? 'polaroid--wide' : ''}`}>
            <img src={IMAGES[`../images/${photo}.jpeg`]} alt={alt} loading="lazy" />
            <figcaption>{caption}</figcaption>
          </figure>
        </div>
      ))}
    </div>
  )
}

export default function Memories() {
  return (
    <>
      <section className="memories" id="memories">
        <h2 data-reveal>2026 looked good on us</h2>
        <Polaroids photos={MEMORIES} />
        <a className="next" href="#himachal">Now, the mountains</a>
      </section>

      <section className="himachal" id="himachal">
        <h2 data-reveal>Five days in Himachal</h2>
        <p className="lead" data-reveal>Cold air, long roads, and you next to me for all of it.</p>
        <Polaroids photos={HIMACHAL} />
        <a className="next" href="#letter">I wrote you something</a>
        <svg className="mountains" viewBox="0 0 1200 320" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 210 150 90l90 70L400 20l150 150 90-60 170 110L960 60l130 110 110-60v210H0Z" />
          <path d="m0 260 130-80 120 70 170-120 150 120 130-70 160 90 150-110 190 110v50H0Z" />
        </svg>
      </section>
    </>
  )
}
