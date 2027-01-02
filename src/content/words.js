// The Monie Experience: all editable story and game copy lives here.
export const INTRO = {
  eyebrow: 'A little world, made for you',
  title: 'Hey Monie,\nmy favourite person ❤️',
  paragraphs: [
    'Welcome to your special place.',
    "I made this because seeing you smile is one of my favourite things.",
    'For a little while, let everything else wait. No stress, no responsibilities, no overthinking.',
    'Just our memories, a few silly surprises, and a whole lot of love.',
    "Ready to see what I've made for you?",
  ],
  sign: 'With love, Abhie ❤️',
  button: "Let's begin our adventure",
}

export const GAMES = [
  {
    id: 'story-quiz', number: '01', title: 'Our Love Story Quiz', subtitle: 'How well do you remember us?', type: 'quiz',
    questions: [
      { prompt: 'Which little escape gave us five days of mountain memories?', options: ['Goa', 'Himachal', 'Jaipur'], answer: 1, note: 'Five days, long roads, cold air, and you beside me.' },
      { prompt: 'What can turn a simple cafe stop into my favourite part of the day?', options: ['The corner table', 'Your happy face when the food arrives', 'The playlist'], answer: 1, note: 'The food is good. Your face is better.' },
      { prompt: 'When I look back on 2026, what do I remember most?', options: ['The dates', 'The places', 'You, in every place'], answer: 2, note: 'You made the moments mean something.' },
    ],
  },
  {
    id: 'love-puzzle', number: '02', title: 'The Love Puzzle', subtitle: 'Find the matching pieces of us.', type: 'memory',
    pairs: [
      ['Mountains', 'Himachal'], ['Long roads', 'Your hand in mine'], ['Cafe stop', 'Your food-arrival face'],
    ],
  },
  {
    id: 'adventure', number: '03', title: 'Choose Our Next Adventure', subtitle: 'Pick the scene. I’ll bring the snacks.', type: 'choice',
    options: [
      { title: 'A spontaneous mountain drive', detail: 'One playlist, too many photos, no rush.', result: 'Already picturing the open road and you in the passenger seat.' },
      { title: 'A tiny cafe we’ve never tried', detail: 'Window seat. Something delicious. Just us.', result: 'I call the window seat. You call dibs on the first bite.' },
      { title: 'A beautifully lazy day', detail: 'Comfy clothes, your favourite food, nowhere to be.', result: 'A perfect plan. I’ll keep the day soft and the snacks close.' },
    ],
  },
  {
    id: 'abhie-quiz', number: '04', title: 'How Well Do You Know Abhie?', subtitle: 'Three very important questions (according to me).', type: 'quiz',
    questions: [
      { prompt: 'What is Abhie’s favourite view?', options: ['A mountain at sunset', 'A city from a rooftop', 'You looking at a mountain'], answer: 2, note: 'You, looking at anything beautiful, is my favourite view.' },
      { prompt: 'What does Abhie want to get better at?', options: ['Listening with care', 'Winning every argument', 'Picking the movie'], answer: 0, note: 'I want to understand you well, especially on the ordinary days.' },
      { prompt: 'What is Abhie cheering for this year?', options: ['Only our plans', 'Every dream you choose', 'More matching outfits'], answer: 1, note: 'Your dreams get the loudest cheer from me.' },
    ],
  },
  {
    id: 'comfort', number: '05', title: 'Your Comfort Zone', subtitle: 'What would feel good right now?', type: 'comfort',
    options: [
      { title: 'A warm hug', detail: 'The long, quiet kind.' },
      { title: 'A little reassurance', detail: 'A few gentle words, no fixing.' },
      { title: 'Some quiet space', detail: 'No questions. I’ll be close when you want me.' },
    ],
  },
  {
    id: 'decode', number: '06', title: 'Decode My Heart', subtitle: 'A few clues from our little universe.', type: 'quiz',
    questions: [
      { prompt: 'I’m not a place, but I hold five days and a hundred memories. What am I?', options: ['Himachal', 'The airport', 'The calendar'], answer: 0, note: 'Correct. The hills were lovely; having you there made it ours.' },
      { prompt: 'I’m a small moment that makes a cafe feel like home. What am I?', options: ['The menu', 'Your smile when the food arrives', 'The bill'], answer: 1, note: 'That little happy face is a whole love language.' },
      { prompt: 'I’m the thing I want to give your dreams, every single time. What am I?', options: ['A deadline', 'A loud cheer', 'A checklist'], answer: 1, note: 'I’ll be right there, cheering for all of it.' },
    ],
  },
  {
    id: 'letters', number: '07', title: 'Letters From Abhie', subtitle: 'Open whichever one you need today.', type: 'letters',
    letters: [
      { title: 'For a heavy day', body: "Hey Monie ❤️\n\nI know today isn't easy, and I wish I could take away all your discomfort.\n\nYou don't have to pretend to be happy around me. You can be yourself, whether you're smiling, annoyed, tired, or simply not in the mood to talk.\n\nTake your time, get some rest, and let me care for you whenever you need me.\n\nYou deserve all the love, patience, and happiness in the world.\n\nI love you, Nannu. ❤️" },
      { title: 'For a big dream', body: 'Whatever you want to build, learn, try, or become, I hope you go for it. You do not need to make your dreams smaller to make anybody comfortable. I’ll be in your corner, proud of you at every step.' },
      { title: 'For an ordinary day', body: 'No special occasion needed. I love the regular parts too: the little updates, the food stops, the quiet drives, and being near you while life happens. You make ordinary feel like somewhere I want to stay.' },
    ],
  },
  {
    id: 'question', number: '08', title: 'One Question That Matters', subtitle: 'No trick answers. Just me, asking you.', type: 'final',
    question: 'Are you ready for more adventures, spontaneous drives, endless conversations, silly fights, beautiful memories, and a future filled with love?',
    options: ['Always with you ❤️', 'Of course, Abhie! 🥹'],
  },
]

export const FINALE = {
  title: 'MONIEEE! ❤️',
  lines: [
    "No matter how many games you win today, I've already won something much more precious.",
    'I found someone whose smile makes my day better, whose presence makes everything feel different, and whose happiness genuinely matters to me.',
    'Thank you for being you.',
    "Here's to us, our adventures, and everything waiting ahead.",
  ],
  sign: 'Forever cheering for you,\nYour Abhie ❤️',
}
