/**
 * Personalization Configuration for Rasgulla's Birthday Surprise
 * Edit any value here to customize names, messages, photos, videos, memories, or music.
 */

export const birthdayConfig = {
  girlfriendName: 'Rasgulla',
  senderName: 'Udit',
  websiteTitle: 'Happy Birthday Rasgulla ❤️',
  signature: 'Made With Love By Udit',
  birthdayDate: 'Today — Your Special Day ✨',

  intro: {
    greeting: 'Hey Rasgulla... 🍡❤️',
    revealLine: 'Someone has made a little world just for you.',
    buttonText: 'Open Your Surprise ✨',
  },

  birthdayMessage: {
    headline: 'HAPPY BIRTHDAY RASGULLA! 🎂',
    subtitle: 'Today is all about you, my favourite person.',
    description:
      'Every smile you share lights up my universe. Take a slow breath, enjoy every little surprise ahead, and feel how deeply you are cherished today and always.',
  },

  // Highlighted keepsake media used across Hero, Love Letter, and Final Surprise
  featuredMedia: {
    heroLeftPhoto: '/photos/memory-1.jpg',
    heroRightPhoto: '/photos/memory-2.jpg',
    letterPhoto: '/photos/memory-3.jpg',
    finaleVideo: '/photos/video-2.mp4',
    finalePhoto: '/photos/memory-7.jpg',
  },

  loveLetter: {
    heading: 'A Little Letter For My Rasgulla',
    buttonText: 'Open My Heart ❤️',
    content: `Dear Rasgulla,

Happy Birthday, my favourite person! ❤️

I don't know how to explain how special you are to me.

Your smile makes everything feel beautiful, and your presence makes ordinary moments special.

I wish you endless happiness, success, good health, and all the beautiful things you deserve.

Keep smiling, keep shining, and never forget how special you are.

You will always be my favourite Rasgulla! 🍡❤️

Happy Birthday!

With lots of love,
Udit ❤️`,
  },

  cake: {
    title: 'Make a Birthday Wish',
    subtitle: 'Close your eyes, think of your sweetest dream, and blow out the candles.',
    buttonText: 'Blow The Candles',
    wishHeadline: 'Make a wish, Rasgulla! ✨',
    wishSubtext: 'May all your dreams come true! ❤️',
  },

  secretMessage: {
    teaser: "Rasgulla, there's one more surprise waiting for you...",
    buttonText: 'Unlock My Secret Message 🔐',
    revealedText:
      "You're my sweetest Rasgulla, and I hope your life stays as sweet as your name. Never stop smiling. ❤️",
  },

  finalMessage: {
    teaser: 'One Last Thing, Rasgulla...',
    buttonText: 'Reveal Your Surprise ❤️',
    content: `Happy Birthday, Rasgulla! ❤️

You deserve endless happiness, beautiful memories, and every dream you've ever wished for.

Thank you for being such a special part of my world.

Keep smiling, my Rasgulla.

Forever With Love,
Udit ❤️`,
  },

  galleryImages: [
    {
      id: 'gal-1',
      type: 'image',
      src: '/photos/memory-1.jpg',
      title: 'That Unforgettable Smile',
      caption: 'The moment my heart knew you were my favourite person in the whole world.',
      date: 'Memory #1',
      accent: 'from-blush-200 via-pink-100 to-lavender-100',
    },
    {
      id: 'gal-2',
      type: 'image',
      src: '/photos/memory-2.jpg',
      title: 'Golden Moments Together',
      caption: 'Even the brightest day feels extra magical whenever you are smiling beside me.',
      date: 'Memory #2',
      accent: 'from-rose-200 via-blush-100 to-amber-50',
    },
    {
      id: 'gal-3',
      type: 'video',
      src: '/photos/video-1.mp4',
      title: 'Moments In Motion ✨',
      caption: 'Watching you smile in motion is my favourite film on repeat.',
      date: 'Video #1',
      accent: 'from-lavender-200 via-blush-100 to-pink-50',
    },
    {
      id: 'gal-4',
      type: 'image',
      src: '/photos/memory-3.jpg',
      title: 'Pure Magic & Laughter',
      caption: 'Ordinary days turn into my favourite stories just because you are there.',
      date: 'Memory #3',
      accent: 'from-lavender-200 via-blush-100 to-pink-50',
    },
    {
      id: 'gal-5',
      type: 'image',
      src: '/photos/memory-4.jpg',
      title: 'Sweet Like Rasgulla 🍡',
      caption: 'My favourite nickname for the sweetest soul I have ever met.',
      date: 'Memory #4',
      accent: 'from-pink-200 via-rose-100 to-lavender-100',
    },
    {
      id: 'gal-6',
      type: 'image',
      src: '/photos/memory-5.jpg',
      title: 'Little Quiet Moments',
      caption: 'Just being with you feels like home, peace, and magic all at once.',
      date: 'Memory #5',
      accent: 'from-blush-100 via-purple-100 to-rose-100',
    },
    {
      id: 'gal-7',
      type: 'video',
      src: '/photos/video-2.mp4',
      title: 'Our Sweetest Reel 🎥',
      caption: 'A little clip full of warmth, laughter, and memories I never want to forget.',
      date: 'Video #2',
      accent: 'from-rose-200 via-pink-100 to-lavender-200',
    },
    {
      id: 'gal-8',
      type: 'image',
      src: '/photos/memory-6.jpg',
      title: 'Always My Favourite',
      caption: 'Every picture with you becomes a keepsake I treasure forever.',
      date: 'Memory #6',
      accent: 'from-rose-100 via-blush-200 to-lavender-200',
    },
    {
      id: 'gal-9',
      type: 'image',
      src: '/photos/memory-7.jpg',
      title: 'Forever & Always ❤️',
      caption: 'Here is to a thousand more photos, adventures, and birthdays together.',
      date: 'Memory #7',
      accent: 'from-blush-200 via-rose-100 to-lavender-100',
    },
  ],

  captions: {
    galleryHeading: 'Our Memory Gallery',
    gallerySubheading:
      'Every photo and video here holds a piece of my heart. Tap any card to view fullscreen with sound.',
    timelineHeading: 'Our Special Memories',
    timelineSubheading:
      'A timeline of moments that made life sweeter with you. You can edit any memory or add new chapters anytime.',
  },

  memories: [
    {
      id: 'mem-1',
      date: 'Chapter 01',
      title: 'The Day Everything Changed',
      caption:
        'From our very first conversations, I knew there was something magical about the way you made me smile effortlessly.',
      image: '/photos/memory-1.jpg',
      mediaType: 'image',
    },
    {
      id: 'mem-2',
      date: 'Chapter 02',
      title: 'Our Endless Talks & Laughs',
      caption:
        'Hours felt like minutes whenever I was listening to you. Every silly joke and late-night chat became a treasure.',
      image: '/photos/memory-4.jpg',
      mediaType: 'image',
    },
    {
      id: 'mem-3',
      date: 'Chapter 03',
      title: 'Moments Caught On Camera 🎥',
      caption:
        'Every little video clip reminds me how alive and happy the world feels whenever we are together.',
      image: '/photos/video-1.mp4',
      mediaType: 'video',
    },
    {
      id: 'mem-4',
      date: 'Chapter 04',
      title: 'Becoming My Rasgulla 🍡',
      caption:
        'Because no other word could capture just how soft, sweet, and irreplaceable you are to my heart.',
      image: '/photos/memory-5.jpg',
      mediaType: 'image',
    },
    {
      id: 'mem-5',
      date: 'Chapter 05',
      title: 'Every Little Snapshot With You',
      caption:
        'From quiet smiles to candid frames, every moment with you is my favourite place to be.',
      image: '/photos/memory-6.jpg',
      mediaType: 'image',
    },
    {
      id: 'mem-6',
      date: 'Chapter 06',
      title: 'Today: Celebrating You ❤️',
      caption:
        'Another year of your light in this world — and I feel so lucky to celebrate it with you.',
      image: '/photos/video-2.mp4',
      mediaType: 'video',
    },
  ],

  backgroundMusic: {
    title: 'Romantic Birthday Melody',
    artist: 'For Rasgulla ❤️',
    src: '/music/romantic-birthday.mp3',
    defaultVolume: 0.45,
  },

  themeColors: {
    blushPink: '#FFE4EE',
    rosePink: '#F43F7D',
    deepRose: '#BE123C',
    lavender: '#E9D5FF',
    white: '#FFFDF9',
    goldAccent: '#FDE68A',
  },
};

export default birthdayConfig;
