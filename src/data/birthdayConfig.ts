export interface MemoryItem {
  id: string;
  /** Local image path inside /public/images/ (supports .jpg, .png, .webp) */
  image: string;
  title: string;
  message: string;
  /** Optional date or short location caption shown cleanly below title */
  caption?: string;
}

export interface BirthdayConfig {
  /** Her first name or affectionate nickname (appears on cake, parcel note, headings) */
  herName: string;
  /** Your name or signature at the bottom of the birthday letter */
  yourName: string;
  /** Optional age displayed on top of the cake. Set to null to hide it. */
  age: number | null;
  /** Main celebration heading after blowing out the candles */
  mainHeading: string;
  /** Romantic subtitle shown during the candle celebration */
  celebrationSubtitle: string;
  /** Path to your optional background music file in /public/audio/ */
  musicPath: string;
  /** Featured photo shown softly at the bottom of the final birthday letter (optional) */
  finalCardPhoto?: string;
  /** Full birthday letter paragraphs — edit freely! */
  letterParagraphs: string[];
  /**
   * Photographs tucked inside the flower bouquet (4 to 6 recommended).
   * Drop your own photos into public/images/memory-1.jpg .. memory-6.jpg
   * or update the filenames/extensions (.jpg, .png, .webp) below.
   */
  memories: MemoryItem[];
}

export const birthdayConfig: BirthdayConfig = {
  herName: 'Varsha 💝',
  yourName: 'Forever Yours: Rohit',
  age: 22,
  mainHeading: 'HAPPY BIRTHDAY, MY BEAUTIFUL WIFEY! ❤️🥹',
  celebrationSubtitle:
    'May your life always be as beautiful and magical as your smile.',
  musicPath: '/audio/birthday-song.mp3',
  finalCardPhoto: '/images/memory-4.jpg',
  letterParagraphs: [
    'My Beautiful Wifey ✨🌍💝🫂,',
    'Happy Birthday to the most beautiful person in my world.🌍 ❤️',
    "I wish I could give you all the happiness in the universe, because that's exactly what you deserve.",
    'Thank you for being my favourite person, my biggest happiness, my comfort, and the most beautiful part of my life.',
    'Every smile of yours makes my day better. Every moment with you becomes a memory I want to keep forever.',
    'I may not always find the perfect words to express how much you mean to me, but I hope you always know how special you are to me.',
    'I promise to keep making memories with you, annoying you, making you smile, supporting your dreams, and loving you through every chapter of life.',
    'Today is your day, but honestly, every day feels special because I have you.',
    'Keep smiling, keep shining, and never forget how deeply you are loved.',
    'Happy Birthday once again, my beautiful girl. ❤️🫂',
  ],
  memories: [
    {
      id: 'memory-1',
      image: '/images/memory-1.jpg',
      title: 'The Day Everything Became More Beautiful',
      message:
        'I wish I could pause moments like these and live in them forever. Every memory with you is a little piece of happiness that I carry in my heart.',
    },
    {
      id: 'memory-2',
      image: '/images/memory-2.jpg',
      title: 'Your Birthday Smile',
      message:
        'The face you made when you saw the surprise. I would do anything in this world just to see that smile every single morning.',
    },
    {
      id: 'memory-3',
      image: '/images/memory-3.jpg',
      title: 'Under Quiet Starry Skies',
      message:
        'Even the quietest nights feel like a fairytale when your hand is in mine. Thank you for being my peace and my favourite adventure.',
    },
    {
      id: 'memory-4',
      image: '/images/memory-4.jpg',
      title: 'Warm Lights & Endless Laughter',
      message:
        'Here is to every dinner date, every late-night laugh, and a thousand more birthdays celebrating the magic of you.',
    },
    // Uncomment below to include 5 or 6 photos in the bouquet (files already exist in public/images/):
    // {
    //   id: 'memory-5',
    //   image: '/images/memory-5.jpg',
    //   title: 'Slow Sunday Mornings',
    //   message:
    //     'Warm coffee, soft sunlight, and you beside me — that will always be my favourite place to be.',
    // },
    // {
    //   id: 'memory-6',
    //   image: '/images/memory-6.jpg',
    //   title: 'Walking Into Forever',
    //   message:
    //     'Every step beside you feels effortless. Today, tomorrow, and always, my heart belongs to you.',
    // },
  ],
};
