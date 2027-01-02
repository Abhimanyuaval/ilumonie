// Every photo and caption lives here.
// To add one: save it in src/images/ as photo21.jpeg, then add a line to a list.
// `wide: true` is for landscape photos.

const files = import.meta.glob('../images/*.jpeg', { eager: true, import: 'default' })
const photo = (name, caption, alt, extra) => ({ src: files[`../images/${name}.jpeg`], caption, alt, ...extra })
const wide = { wide: true }

// Full-screen opening story: one photo, one line
export const STORY = [
  photo('photo20', '2026 gave me only 38 days with you. And they became my whole year.', 'A selfie together in the car'),
  photo('photo4', 'It gave me mountains, cold air and long roads. And your hand through all of it.', 'Cheek to cheek in the forest'),
  photo('photo9', 'But the best thing 2026 gave me has a name. Monie.', 'Monie in a cream coat beside a lake'),
]

export const MEMORIES = {
  title: '2026 looked good on us',
  photos: [
    photo('photo2', 'The tree was pretty. You were prettier.', 'The two of us beside a Christmas tree'),
    photo('photo7', 'Your place, right here on my shoulder', 'Monie resting on Abhi’s shoulder at night', wide),
    photo('photo3', 'Us, matching in black', 'A mirror photo, both of us in black'),
  ],
}

export const HIMACHAL = {
  title: 'Five days in Himachal',
  line: 'I’d do every kilometre again, if it’s with you.',
  photos: [
    photo('photo6', 'Blue sky, tall trees, you', 'The two of us in front of tall pine trees'),
    photo('photo14', 'Eyes closed, completely home', 'Monie hugging Abhi above a mountain valley', wide),
    photo('photo13', 'Top of the world, and still looking at you', 'A selfie together under a cloudy mountain sky', wide),
  ],
}

export const HER = {
  title: 'And then there’s you',
  line: 'My camera roll has a favourite. So do I.',
  photos: [
    photo('photo11', 'The sunset tried so hard to compete', 'Monie looking out at an orange sunset'),
    photo('photo12', 'Your face when the food arrives', 'Monie being playful behind a cake and a cold coffee'),
    photo('photo8', 'I’d follow you anywhere', 'Monie looking across the lake'),
    photo('photo15', 'Waiting for food, melting my heart', 'Monie resting her head on her hand in a cafe'),
    photo('photo19', 'All those city lights, and I only saw you', 'Monie at night under prayer flags'),
  ],
}

// Tucked into the love letter
export const LETTER_PHOTO = photo('photo5', '', 'A selfie together on a mountain road')

// The hidden photo at the very end
export const SURPRISE = photo('photo1', '', 'Abhi and Monie, with Monie leaning on Abhi’s shoulder')
