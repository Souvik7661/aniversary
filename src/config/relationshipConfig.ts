export interface MemoryItem {
  id: string;
  date: string;
  location: string;
  title: string;
  image: string;
  story: string;
  caption: string;
  // For memory guessing game
  question: string;
  options: string[];
  correctOptionIndex: number;
}

export interface TimelineChapter {
  id: string;
  number: string;
  title: string;
  date: string;
  subtitle: string;
  story: string;
  caption: string;
  image: string;
}

export interface SongItem {
  id: string;
  category: string;
  title: string;
  artist: string;
  duration: string;
  reason: string;
  coverImage: string;
  audioFreq?: number; // Frequency for ambient synthesizer play preview
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface InsideJoke {
  id: string;
  title: string;
  category: string;
  previewText: string;
  revealedText: string;
  iconName?: string;
}

export const relationshipConfig = {
  yourName: "Souvik",
  herName: "Shona",
  anniversaryDate: "August 9, 2026",

  startDate: "August 9, 2022",
  yearsCount: 4,
  daysCount: 1460,

  hero: {
    title: "OUR STORY",
    subtitle: "4 YEARS • ONE LOVE • COUNTLESS MEMORIES",
    mainTextLines: [
      "4 YEARS.",
      "1,460 DAYS.",
      "COUNTLESS MEMORIES.",
      "AND STILL YOU."
    ],
    heroImage: "/images/memory-01.jpg",
    quote: "If I had to choose you again, I'd choose you faster.",
    scrollPrompt: "SCROLL TO BEGIN ↓"
  },

  beginning: {
    heading: "WHERE IT ALL BEGAN",
    startDateLabel: "AUGUST 9, 2022",
    leadText: "Four years ago, something began that neither of us knew would become one of the most beautiful parts of our lives.",
    cards: [
      {
        title: "HOW WE MET",
        subtitle: "A serendipitous spark",
        description: "That unexpected moment our paths crossed. A simple glance that silently rewritten all our tomorrows.",
        image: "/images/memory-01.jpg"
      },
      {
        title: "OUR FIRST CONVERSATION",
        subtitle: "Hours felt like seconds",
        description: "We started talking and time simply vanished. Nervous smiles, endless topics, and a feeling that we'd known each other forever.",
        image: "/images/memory-02.png"
      },
      {
        title: "OUR FIRST DATE",
        subtitle: "The butterflies & laughter",
        description: "Heart racing, dressing up with care, and that quiet walk where every word felt magical.",
        image: "/images/memory-03.jpg"
      }
    ]
  },

  timeline: [
    {
      id: "ch-1",
      number: "CHAPTER 01",
      title: "THE BEGINNING",
      date: "YEAR 1 • 2022",
      subtitle: "The moment everything changed",
      story: "The moment everything changed without either of us realizing it. Learning each other's quirks, favorite songs, and late-night thoughts.",
      caption: "When strangers became inseparable.",
      image: "/images/memory-01.jpg"
    },
    {
      id: "ch-2",
      number: "CHAPTER 02",
      title: "THE MEMORIES",
      date: "YEAR 2 • 2023",
      subtitle: "Building our world frame by frame",
      story: "Exploring new places, spontaneous trips, festivals, and creating an endless gallery of genuine happiness.",
      caption: "Every ordinary day turned extraordinary.",
      image: "/images/memory-03.jpg"
    },
    {
      id: "ch-3",
      number: "CHAPTER 03",
      title: "THE CHAOS",
      date: "YEAR 3 • 2024",
      subtitle: "Through storms & silly arguments",
      story: "We laughed until our stomachs hurt, argued over silly things, supported each other through tough days, and grew stronger together.",
      caption: "Imperfection made perfect by unconditional love.",
      image: "/images/memory-05.jpg"
    },
    {
      id: "ch-4",
      number: "CHAPTER 04",
      title: "THE US",
      date: "YEAR 4 • 2025 - PRESENT",
      subtitle: "Choosing each other every single day",
      story: "Four years in, and looking into your eyes still gives me the same warmth as day one. Two souls, one journey.",
      caption: "Four years down, a lifetime to go.",
      image: "/images/memory-02.png"
    }
  ] as TimelineChapter[],

  memories: [
    {
      id: "mem-1",
      date: "FESTIVAL NIGHT",
      location: "Fairgrounds & Ferris Wheel",
      title: "The Ferris Wheel Evening",
      image: "/images/memory-03.jpg",
      story: "Surrounded by glowing lights and the whirring giant Ferris wheel, we stood together taking photos and laughing. Everything felt like a scene straight out of a romance film.",
      caption: "Lighted skies and endless smiles.",
      question: "Where was this magical glowing background photo taken?",
      options: [
        "At the carnival evening by the Ferris wheel",
        "During a rooftop cafe date",
        "On a midnight city stroll"
      ],
      correctOptionIndex: 0
    },
    {
      id: "mem-2",
      date: "TRADITIONAL CELEBRATION",
      location: "Fairy Light Mirror Corner",
      title: "The Blue & Gold Match",
      image: "/images/memory-01.jpg",
      story: "Dressed in vibrant traditional outfits under warm string lights. You held your phone up for a mirror selfie while I rested near your shoulder — one of my absolute absolute favorite photos of us.",
      caption: "Warm lights and matching hearts.",
      question: "What were we wearing in our iconic fairy-light mirror selfie?",
      options: [
        "Casual jeans & leather jackets",
        "Blue traditional kurta and saree",
        "Winter hoodies and beanies"
      ],
      correctOptionIndex: 1
    },
    {
      id: "mem-3",
      date: "PURPLE ELEGANCE",
      location: "Mirror Selfie Moments",
      title: "The Purple Patterned Dress",
      image: "/images/memory-02.png",
      story: "You looked effortlessly stunning in your floral purple outfit. Standing together in front of the mirror, catching that playful glance.",
      caption: "You make every frame look beautiful.",
      question: "What detail makes this mirror selfie so special?",
      options: [
        "Your elegant purple outfit & bright smile",
        "We were wearing matching sunglasses",
        "It was taken in an elevator"
      ],
      correctOptionIndex: 0
    },
    {
      id: "mem-4",
      date: "CAFE DATE",
      location: "Green Arch Accent Wall",
      title: "Warm Cafe Smiles",
      image: "/images/memory-05.jpg",
      story: "Sitting side-by-side with the emerald geometric backdrop. Good food, warm drinks, and hours of effortless conversation.",
      caption: "My favorite place is right beside you.",
      question: "What was the backdrop in our cozy cafe selfie?",
      options: [
        "A red brick wall",
        "Green arch pattern wallpaper",
        "A beach ocean sunset"
      ],
      correctOptionIndex: 1
    },
    {
      id: "mem-5",
      date: "SOLO STUNNER",
      location: "Dressing Up Moments",
      title: "The Goddess in Purple",
      image: "/images/memory-04.jpg",
      story: "A quiet full-length snapshot before stepping out. Just a reminder of how breathtaking you are, every single day.",
      caption: "The prettiest girl in the world.",
      question: "Who is the absolute prettiest person featured in this photo?",
      options: [
        "My fiancée Shona ❤️",
        "Definitely Shona ❤️",
        "Without a doubt, Shona ❤️"
      ],

      correctOptionIndex: 0
    }
  ] as MemoryItem[],

  soundtrack: [
    {
      id: "song-1",
      category: "THE BEGINNING",
      title: "Can't Help Falling in Love",
      artist: "Kinna Grannis / Elvis Presley",
      duration: "3:21",
      reason: "Because from the very first week, taking a chance on us was the easiest decision I ever made.",
      coverImage: "/images/memory-01.jpg",
      audioFreq: 440
    },
    {
      id: "song-2",
      category: "FALLING FOR YOU",
      title: "Perfect",
      artist: "Ed Sheeran",
      duration: "4:23",
      reason: "Reminds me of dancing with you in quiet rooms and realizing I found a love that is uniquely ours.",
      coverImage: "/images/memory-03.jpg",
      audioFreq: 523.25
    },
    {
      id: "song-3",
      category: "OUR CHAOS",
      title: "You & I",
      artist: "One Direction / Acoustic",
      duration: "3:58",
      reason: "Through crazy schedules, small misunderstandings, and chaotic days, nothing could ever tear us apart.",
      coverImage: "/images/memory-05.jpg",
      audioFreq: 659.25
    },
    {
      id: "song-4",
      category: "LATE NIGHT TALKS",
      title: "All of Me",
      artist: "John Legend",
      duration: "4:29",
      reason: "For all the midnight phone calls, deep secrets shared in whispers, and loving all your curves and edges.",
      coverImage: "/images/memory-02.png",
      audioFreq: 587.33
    },
    {
      id: "song-5",
      category: "FOREVER",
      title: "Until I Found You",
      artist: "Stephen Sanchez",
      duration: "2:57",
      reason: "I would never fall in love until I found you. You are my home, my anchor, and my forever.",
      coverImage: "/images/memory-04.jpg",
      audioFreq: 698.46
    }
  ] as SongItem[],

  thankYouCards: [
    {
      title: "THANK YOU.",
      subtitle: "Thank you for staying.",
      text: "Through every high and low, through every tough day and joyous moment, you chose to hold my hand and stay by my side."
    },
    {
      title: "THANK YOU.",
      subtitle: "Thank you for understanding me.",
      text: "Even when I couldn't find the right words, you understood my silence, my thoughts, and my heart better than anyone else."
    },
    {
      title: "THANK YOU.",
      subtitle: "Thank you for believing in me.",
      text: "When I doubted myself, your faith in me was the anchor that kept me grounded and pushed me forward."
    },
    {
      title: "THANK YOU.",
      subtitle: "Thank you for making ordinary days special.",
      text: "A simple grocery run, a quiet cup of tea, or a lazy Sunday on the couch becomes a cherished memory because of you."
    },
    {
      title: "THANK YOU.",
      subtitle: "Thank you for choosing me.",
      text: "Out of 8 billion people in this world, waking up knowing I get to love you is my greatest blessing."
    },
    {
      title: "THANK YOU.",
      subtitle: "And thank you for being my safest place.",
      text: "No matter how chaotic the world gets, inside your arms is where I am always at peace."
    }
  ],

  quizQuestions: [
    {
      id: 1,
      question: "Who said 'I love you' first?",
      options: ["Souvik", "Ananya", "We both blurted it out together", "It was obvious without words"],
      correctIndex: 0,
      explanation: "Souvik couldn't hold back the feeling any longer! ❤️"
    },
    {
      id: 2,
      question: "Where did we have our very first memorable date?",
      options: ["A cozy coffee shop", "The fair near the Ferris wheel", "A quiet park stroll", "A late-night dinner place"],
      correctIndex: 0,
      explanation: "Where time stopped and we talked for hours over warm drinks!"
    },
    {
      id: 3,
      question: "What is our absolute funniest inside memory?",
      options: [
        "Bursting into laughter over a bad dad joke in public",
        "Getting lost and pretending it was part of the trip plan",
        "Fighting over who gets the last bite of food",
        "All of the above!"
      ],
      correctIndex: 3,
      explanation: "Every single one of these made us laugh until our cheeks hurt! 😂"
    },
    {
      id: 4,
      question: "What is the secret superpower of our relationship?",
      options: [
        "Telepathic look across a crowded room",
        "Turning any bad day into a good one with one hug",
        "Finishing each other's sentences",
        "All of the above"
      ],
      correctIndex: 3,
      explanation: "We are the ultimate team! ❤️"
    },
    {
      id: 5,
      question: "How many days have we loved each other so far?",
      options: ["365 days", "1,000 days", "1,460 days and counting!", "Infinite days"],
      correctIndex: 2,
      explanation: "1,460 beautiful days of 4 whole years together!"
    }
  ] as QuizQuestion[],

  insideJokes: [
    {
      id: "ij-1",
      title: "The Secret Eye Roll",
      category: "OUR CODE",
      previewText: "That one look we give each other in public...",
      revealedText: "Whenever someone says something ridiculous, we exchange that 0.5-second glance that says 'Are you hearing this too?' without uttering a single word."
    },
    {
      id: "ij-2",
      title: "The Food Stealer",
      category: "DINING RULES",
      previewText: "'I'm not that hungry, I'll just have a little bit of yours...'",
      revealedText: "Proceeds to eat 70% of my fries! But honestly, watching you enjoy food is one of my favorite things in the world."
    },
    {
      id: "ij-3",
      title: "Special Nicknames",
      category: "ENDEARMENTS",
      previewText: "Names that nobody else is ever allowed to hear...",
      revealedText: "The goofy cute nicknames we only call each other when nobody else is around."
    },
    {
      id: "ij-4",
      title: "Late Night Debates",
      category: "MIDNIGHT THOUGHTS",
      previewText: "Solving the world's deepest mysteries at 2 AM...",
      revealedText: "From deep emotional conversations to silly hypothetical scenarios that make zero sense the next morning."
    },
    {
      id: "ij-5",
      title: "The '5 More Minutes' Lie",
      category: "MORNING ROUTINE",
      previewText: "'Just 5 more minutes of cuddling...'",
      revealedText: "Which inevitably turns into 45 extra minutes of warmth and refusing to let go of each other."
    }
  ] as InsideJoke[],

  loveLetter: `My love,

Four years.

Sometimes that number feels huge.
Sometimes it feels like yesterday.

We've laughed until our stomachs hurt.
We've argued over silly little things.
We've grown, learned, adapted, and blossomed.
We've changed in the best possible ways.

But through every single shift, through every season and every storm,
I still find myself choosing you — over and over again.

If life gave me the chance to start all over again,
to travel back in time and pick any path in the universe...

I'd still find my way back to you.

Every single time.

With all my heart, forever and always.

— Souvik`,

  futureMessages: [
    "More sunsets watched hand-in-hand.",
    "More silly arguments resolved with tight hugs.",
    "More late-night deep conversations.",
    "More spontaneous road trips & adventures.",
    "More candid photographs capturing pure joy.",
    "More quiet, peaceful ordinary days together.",
    "More us — forever & always."
  ],

  secretSurprise: {
    title: "One More Thing... 🎁",
    message: "PS: No matter how many websites I build or how many words I write, my absolute favorite place in the entire world will always be right next to you. Happy 4th Anniversary, my soulmate."
  }
};
