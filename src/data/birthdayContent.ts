/**
 * Everything Nehu reads lives here.
 * Photographs live in public/assets/photos (01.jpg … 08.jpg).
 * Gift photos live in public/assets/gifts (01.jpg and 02.jpg).
 * Music plays from public/assets/music/ambient.wav.
 * Replace that file, or point musicSrc at your own instrumental.
 */

export const chapterMeta = [
  { id: 'door', label: 'The door' },
  { id: 'note', label: 'A note' },
  { id: 'sky', label: 'For you' },
  { id: 'memories', label: 'Memories' },
  { id: 'gifts', label: 'Treasures' },
  { id: 'smiles', label: 'Smiles' },
  { id: 'cake', label: 'A wish' },
  { id: 'distance', label: 'Miles' },
  { id: 'letter', label: 'A letter' },
  { id: 'finale', label: 'Always' },
] as const

export const doorCopy = {
  greeting: 'Hey, Nehu...',
  title: 'Someone has created a little world just for you.',
  lede: "Ready to see what's waiting inside?",
  button: 'Open your little universe ✨',
}

export const envelopeCopy = {
  kicker: 'A little note, before we begin...',
  address: 'To Nehu, with a little extra love.',
  name: 'Nehu',
  message: `Hey Nehu!

Before anything else, I just want you to know that someone out here is really, really grateful to have you in their life.

Today is all about you.

So take a little time, get comfortable and enjoy this tiny world I made for you.

Let's begin...`,
  button: 'Take me on this journey →',
  hint: 'Open the envelope',
}

export const universeCopy = {
  name: 'NEHU',
  lines: [
    { kind: 'title' as const, text: 'Some people make the world a little brighter.' },
    { kind: 'title' as const, text: "And you're one of them." },
    { kind: 'line' as const, text: 'Your smile has a way of making things feel lighter.' },
    { kind: 'line' as const, text: 'Your presence is something I genuinely appreciate.' },
    {
      kind: 'line' as const,
      text: "You're one of those rare people who become important without even realizing how much they mean to someone.",
    },
    { kind: 'line' as const, text: 'I hope you always remember how wonderful you are.' },
    { kind: 'line' as const, text: 'Never stop being yourself. Never stop smiling.' },
    {
      kind: 'line' as const,
      text: 'I genuinely wish the world gives you as much happiness as you bring into the lives of people around you.',
    },
  ],
  next: 'Continue',
  done: 'Keep going →',
}

export type Memory = {
  id: string
  src: string
  caption: string
  date: string
  note: string
  tilt: number
  art: 1 | 2 | 3 | 4 | 5 | 6
  /** CSS object-position, so faces stay in the polaroid crop. */
  focus?: string
  /** Extra zoom inside the frame, for prints that already have a border. */
  zoom?: number
}

export const memoriesCopy = {
  title: 'Some moments deserve to stay forever.',
  text: 'A few photographs, a few memories and a collection of little moments that mean more than words can explain.',
  turn: 'Turn it over',
  turnBack: 'See the photograph',
  close: 'Close',
}

export const memories: Memory[] = [
  {
    id: 'm1',
    src: '/assets/photos/01.jpg',
    caption: 'Little you',
    date: 'Way back',
    note: 'The smallest version of you still looks exactly like the person I know.',
    tilt: -2.2,
    art: 1,
    focus: 'center 42%',
    zoom: 1.16,
  },
  {
    id: 'm2',
    src: '/assets/photos/02.jpg',
    caption: 'That smile',
    date: 'Up close',
    note: 'This one feels like you leaning in, just to share a smile.',
    tilt: 1.6,
    art: 2,
    focus: 'center 38%',
  },
  {
    id: 'm3',
    src: '/assets/photos/03.jpg',
    caption: 'Soft company',
    date: 'Glasses on',
    note: 'A stuffed friend, a blue shirt, and you looking perfectly content.',
    tilt: -1.4,
    art: 3,
    focus: 'center 32%',
  },
  {
    id: 'm4',
    src: '/assets/photos/04.jpg',
    caption: 'At home',
    date: 'Mirror light',
    note: 'White and green, a red skirt, and you standing in your own room.',
    tilt: 2,
    art: 4,
    focus: 'center 30%',
  },
  {
    id: 'm5',
    src: '/assets/photos/05.jpg',
    caption: 'Side by side',
    date: 'Together',
    note: 'Two faces, one photograph, and a smile that doesn’t need explaining.',
    tilt: -1.8,
    art: 5,
    focus: 'center 42%',
  },
  {
    id: 'm6',
    src: '/assets/photos/06.jpg',
    caption: 'In red',
    date: 'Dressed up',
    note: 'You sat there in red and white like the room had been waiting for you.',
    tilt: 1.2,
    art: 6,
    focus: 'center 58%',
  },
  {
    id: 'm7',
    src: '/assets/photos/07.jpg',
    caption: 'First sight',
    date: 'The first one',
    note: 'This is the first picture I ever saw of you. First time seeing this cutie.',
    tilt: -2,
    art: 1,
    focus: '78% 42%',
  },
  {
    id: 'm8',
    src: '/assets/photos/08.jpg',
    caption: 'Across the screen',
    date: 'Miles apart',
    note: 'Even a small window on a call still feels like sitting near you.',
    tilt: 1.5,
    art: 2,
    focus: 'center 62%',
  },
]

export type Gift = {
  id: string
  title: string
  src: string
  story: string
  wrap: 'blush' | 'lilac' | 'peach'
  art: 1 | 2 | 3
  focus?: string
  /** Wider frame for a landscape photograph. */
  wide?: boolean
  /** Full-height frame for a tall photograph. */
  tall?: boolean
}

export const giftsCopy = {
  title: 'The two cutest gifts.',
  text: 'They stayed with me. Not because they are grand, but because they came from you.',
  close: 'Close this gift',
  openHint: 'Open',
}

export const gifts: Gift[] = [
  {
    id: 'g1',
    title: 'This rose',
    src: '/assets/gifts/01.jpg',
    story: 'A handmade rose in a little pot. One of the two cutest gifts I have, and it still sits with me.',
    wrap: 'blush',
    art: 1,
    focus: 'center 42%',
    tall: true,
  },
  {
    id: 'g2',
    title: 'Four little pandas',
    src: '/assets/gifts/02.jpg',
    story: 'These four stayed too. The other of the two cutest gifts, and they still make me smile.',
    wrap: 'lilac',
    art: 2,
    focus: 'center',
    wide: true,
  },
]

export const smilesCopy = {
  title: 'A little collection of reminders, just for you.',
  empty: 'Eight little notes. Open any of them.',
  count: (opened: number, total: number) => `You've opened ${opened} of ${total}`,
}

export const smileNotes = [
  { id: 's1', front: 'A reminder', back: 'You deserve all the happiness in this world.' },
  { id: 's2', front: 'Keep this', back: 'Never forget how special you are.' },
  { id: 's3', front: 'For your smile', back: 'Keep smiling. It suits you beautifully.' },
  { id: 's4', front: 'A quiet wish', back: 'I hope every little dream of yours comes true.' },
  { id: 's5', front: 'Remember', back: 'Always be proud of the person you are.' },
  { id: 's6', front: 'Truly', back: 'You make more of a difference than you realize.' },
  { id: 's7', front: 'Stay golden', back: 'Never let the world take away your beautiful spark.' },
  { id: 's8', front: 'For later', back: "Here's to endless happiness and beautiful adventures." },
]

export const cakeCopy = {
  hello: 'Okay, birthday girl...',
  moment: 'Your moment is finally here.',
  wish: 'Make a wish. A really beautiful one.',
  wishButton: 'Make a wish ✨',
  kept: 'Got your wish? Keep it close.',
  official: "Now, let's make it official!",
  blow: 'Blow out the candles',
  title: 'HAPPY BIRTHDAY, NEHU! ❤️',
  message:
    'May this year bring you beautiful surprises, endless happiness, exciting adventures and everything your heart wishes for.',
}

export const distanceCopy = {
  title: 'Different cities. One very special place in my heart.',
  from: 'Hyderabad',
  to: 'Sonipat',
  message:
    'I wish I could be there in person today, celebrating with you and seeing that beautiful smile.\n\nBut until then, here’s a little piece of my world reaching yours.',
}

export const letterCopy = {
  title: 'One last thing I wanted to tell you...',
  body: `Dear Nehu,

Happy Birthday!

I genuinely don't know how to put into words how special you are to me.

I'm really grateful that life brought someone like you into my world. We meet so many people along the way, but only a few become genuinely important to us. And you're one of those people I'll always be thankful for.

You understand me in ways that not everyone does, and that's something I never want to take for granted.

Your smile, your personality and simply the person you are make you incredibly special.

I hope you always stay happy. I hope life gives you endless reasons to smile. I hope you achieve everything you've ever dreamed about and experience all the beautiful things you deserve.

Thank you for the little things, the memories, the thoughtful gestures and for being someone who means so much to me.

I wish I could be in Sonipat today, celebrating with you in person. But I hope this little surprise makes you feel celebrated even from miles away.

No matter how far apart we are, you'll always have a special place in my heart.

Keep smiling, Nehu. Always.

Happy Birthday to one of the best people I've ever met.

With lots of love,
Always cheering for you. ❤️`,
  surprise: 'Wait... one last little surprise.',
}

export const finaleCopy = {
  message: `Nehu, I hope you always stay happy, keep smiling and never forget how special you are.

Thank you for being you.

You will always be one of the most beautiful parts of my world.

Happy Birthday! ❤️`,
  signoff: 'Made with love, from Hyderabad to Sonipat.',
  again: 'Experience this little universe again',
}

export const musicSrc = '/assets/music/ambient.wav'
