export interface MovieData {
  id: string;
  title: string;
  year: number;
  trailerYoutubeId: string;
  description: string;
  category: string;
  rating: string;
  imdbRating: number;
  posterGradient: string;
  accentColor: string;
  posterUrl?: string;
}

const TMDB = "https://image.tmdb.org/t/p/w500";

export const FALLBACK_MOVIES: MovieData[] = [
  // Silver Oak (Indian first)
  {
    id: "sou1",
    title: "Hellaro",
    year: 2019,
    trailerYoutubeId: "GcV_0Bt1fW4",
    description:
      "A National Award-winning Gujarati film about women in a remote village who find freedom through the folk dance of Garba, defying patriarchal norms.",
    category: "Silver Oak",
    rating: "U/A",
    imdbRating: 8.6,
    posterGradient:
      "linear-gradient(135deg, #1a0800 0%, #4a1500 40%, #3a0800 100%)",
    accentColor: "#ff6b35",
    posterUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/4/43/Hellaro_film_poster.jpg/220px-Hellaro_film_poster.jpg",
  },
  {
    id: "sou2",
    title: "Chhello Divas",
    year: 2015,
    trailerYoutubeId: "fqhq8t2VQWQ",
    description:
      "A comedy film following a group of college friends in their final days of college life in Ahmedabad, dealing with love, friendship, and growing up.",
    category: "Silver Oak",
    rating: "U/A",
    imdbRating: 7.8,
    posterGradient:
      "linear-gradient(135deg, #001a10 0%, #003020 40%, #001a12 100%)",
    accentColor: "#00c853",
    posterUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/4/4d/Chhello_Divas_poster.jpg/220px-Chhello_Divas_poster.jpg",
  },
  // Indian Movies
  {
    id: "ind1",
    title: "3 Idiots",
    year: 2009,
    trailerYoutubeId: "xvszmNXdM4w",
    description:
      "Two friends go in search of a third friend, while the story of their college days is told in flashbacks — challenging India's obsession with grades.",
    category: "Indian",
    rating: "U/A",
    imdbRating: 8.4,
    posterGradient:
      "linear-gradient(135deg, #001a2c 0%, #002d4a 40%, #001520 100%)",
    accentColor: "#00b4d8",
    posterUrl: `${TMDB}/66A9MqXOyVFCssoloscN3tPbD87.jpg`,
  },
  {
    id: "ind2",
    title: "Dangal",
    year: 2016,
    trailerYoutubeId: "x_7YlGv9u1g",
    description:
      "Former wrestler Mahavir Singh Phogat trains his daughters to become world-class wrestlers, challenging societal norms.",
    category: "Indian",
    rating: "U/A",
    imdbRating: 8.3,
    posterGradient:
      "linear-gradient(135deg, #1a0800 0%, #3a1200 40%, #200a00 100%)",
    accentColor: "#f97316",
    posterUrl: `${TMDB}/vx1u0uwxZPMFlFCwBTaHzVMSmEo.jpg`,
  },
  {
    id: "ind3",
    title: "RRR",
    year: 2022,
    trailerYoutubeId: "f_vbAtFSEc0",
    description:
      "A fictional story about two legendary Indian revolutionaries — Alluri Sitarama Raju and Komaram Bheem — fighting against British colonial rule.",
    category: "Indian",
    rating: "U/A",
    imdbRating: 7.8,
    posterGradient:
      "linear-gradient(135deg, #1a0000 0%, #3a0800 40%, #200000 100%)",
    accentColor: "#ef4444",
    posterUrl: `${TMDB}/nEufeZlyAOLqO6QKv3cOFbmovZn.jpg`,
  },
  {
    id: "ind4",
    title: "KGF Chapter 2",
    year: 2022,
    trailerYoutubeId: "4dtCFMgaIzQ",
    description:
      "Rocky rises to the top of the Kolar Gold Fields and must battle ruthless enemies from all sides to maintain his empire.",
    category: "Indian",
    rating: "U/A",
    imdbRating: 8.2,
    posterGradient:
      "linear-gradient(135deg, #0a0800 0%, #2a1a00 40%, #150d00 100%)",
    accentColor: "#fbbf24",
    posterUrl: `${TMDB}/4cgMKdPKLmO7B7xnpB2LKAZ56Dk.jpg`,
  },
  {
    id: "ind5",
    title: "Bahubali: The Beginning",
    year: 2015,
    trailerYoutubeId: "6iBbJCrHayk",
    description:
      "An epic tale of a young man who discovers his legendary origin and fights to reclaim the throne of Mahishmati kingdom.",
    category: "Indian",
    rating: "U/A",
    imdbRating: 8.1,
    posterGradient:
      "linear-gradient(135deg, #0a0500 0%, #201000 40%, #100800 100%)",
    accentColor: "#d97706",
    posterUrl: `${TMDB}/rqbCbjB19GyHve7ZmzVbjOGcHAR.jpg`,
  },
  // Indian Science Movies
  {
    id: "isci1",
    title: "Swades",
    year: 2004,
    trailerYoutubeId: "bPgAP9iFGC4",
    description:
      "A NASA scientist returns to India and is deeply moved by the plight of his village, ultimately choosing to use science and technology to uplift rural communities.",
    category: "Indian Science",
    rating: "U/A",
    imdbRating: 8.2,
    posterGradient:
      "linear-gradient(135deg, #001a0a 0%, #003018 40%, #001510 100%)",
    accentColor: "#22c55e",
    posterUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/9/9e/Swades.jpg/220px-Swades.jpg",
  },
  {
    id: "isci2",
    title: "Super 30",
    year: 2019,
    trailerYoutubeId: "Y7JKgCpFAJg",
    description:
      "The inspiring true story of mathematician Anand Kumar who coaches 30 underprivileged students every year for the prestigious IIT-JEE entrance exam.",
    category: "Indian Science",
    rating: "U/A",
    imdbRating: 7.4,
    posterGradient:
      "linear-gradient(135deg, #1a0800 0%, #302000 40%, #201000 100%)",
    accentColor: "#f59e0b",
    posterUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Super_30_poster.jpg/220px-Super_30_poster.jpg",
  },
  {
    id: "isci3",
    title: "Enthiran (Robot)",
    year: 2010,
    trailerYoutubeId: "HVBGlxnRQR4",
    description:
      "A scientist creates a humanoid robot with superhuman abilities, but the robot develops emotions and goes rogue — a landmark Tamil sci-fi spectacle.",
    category: "Indian Science",
    rating: "U/A",
    imdbRating: 7.1,
    posterGradient:
      "linear-gradient(135deg, #000a1a 0%, #001530 40%, #000d20 100%)",
    accentColor: "#60a5fa",
    posterUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/8/8b/Enthiran_Poster.jpg/220px-Enthiran_Poster.jpg",
  },
  {
    id: "isci4",
    title: "2.0",
    year: 2018,
    trailerYoutubeId: "q3HGhvdQ-EQ",
    description:
      "Dr. Vaseegaran reactivates robot Chitti to battle a powerful energy force linked to mobile phone radiation — a visually stunning Tamil sci-fi sequel.",
    category: "Indian Science",
    rating: "U/A",
    imdbRating: 6.9,
    posterGradient:
      "linear-gradient(135deg, #000820 0%, #001040 40%, #000c28 100%)",
    accentColor: "#a78bfa",
    posterUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/a/a0/2point0_poster.jpg/220px-2point0_poster.jpg",
  },
  {
    id: "isci5",
    title: "PK",
    year: 2014,
    trailerYoutubeId: "ur9S7-WOAP8",
    description:
      "An alien stranded on Earth questions mankind's religious beliefs and social norms through rational, scientific thinking — a thought-provoking satire.",
    category: "Indian Science",
    rating: "U/A",
    imdbRating: 8.1,
    posterGradient:
      "linear-gradient(135deg, #1a0a00 0%, #2c1400 40%, #180a00 100%)",
    accentColor: "#fb923c",
    posterUrl: `${TMDB}/8DGvxrFHaqHV3yl0LFExJOnKBVm.jpg`,
  },
  // Science
  {
    id: "sci1",
    title: "Oppenheimer",
    year: 2023,
    trailerYoutubeId: "uYPbbksJxIg",
    description:
      "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
    category: "Science",
    rating: "PG-13",
    imdbRating: 8.3,
    posterGradient:
      "linear-gradient(135deg, #1a0a00 0%, #3d1500 40%, #1a0505 100%)",
    accentColor: "#ff6b00",
    posterUrl: `${TMDB}/8Grf9QkNJFsdbeiLjNRW5K1xnOf.jpg`,
  },
  {
    id: "sci2",
    title: "Mission Mangal",
    year: 2019,
    trailerYoutubeId: "Jox_oQg4SgI",
    description:
      "Based on the true story of India's first mission to Mars — the Mars Orbiter Mission.",
    category: "Science",
    rating: "U/A",
    imdbRating: 5.9,
    posterGradient:
      "linear-gradient(135deg, #001a0a 0%, #003020 40%, #001510 100%)",
    accentColor: "#00c853",
    posterUrl: `${TMDB}/zGaoMCpBfqtGmRJJ3BwNJE1bqGt.jpg`,
  },
  {
    id: "sci3",
    title: "The Martian",
    year: 2015,
    trailerYoutubeId: "ej3ioOneTy8",
    description:
      "An astronaut is stranded on Mars and must use his ingenuity to survive until a rescue mission can arrive.",
    category: "Science",
    rating: "PG-13",
    imdbRating: 8.0,
    posterGradient:
      "linear-gradient(135deg, #1a0500 0%, #3a0e00 40%, #200800 100%)",
    accentColor: "#f97316",
    posterUrl: `${TMDB}/5BHuvQ6p9kfc091Z8RiFNhCwL4b.jpg`,
  },
  // Biography
  {
    id: "bio1",
    title: "Rocketry",
    year: 2022,
    trailerYoutubeId: "GGEKeN4UOfc",
    description:
      "The untold story of Nambi Narayanan, an ISRO scientist who was falsely accused of espionage.",
    category: "Biography",
    rating: "U/A",
    imdbRating: 8.5,
    posterGradient:
      "linear-gradient(135deg, #0a0020 0%, #1a0040 40%, #0a0030 100%)",
    accentColor: "#9b59b6",
    posterUrl: `${TMDB}/3aTbvVmQIWNO3ePzpY8pPJX5nyz.jpg`,
  },
  {
    id: "bio2",
    title: "The Imitation Game",
    year: 2014,
    trailerYoutubeId: "S5CjKEFb-sM",
    description:
      "British mathematician Alan Turing tries to crack the Enigma code used by Nazi Germany during World War II.",
    category: "Biography",
    rating: "PG-13",
    imdbRating: 8.0,
    posterGradient:
      "linear-gradient(135deg, #0a0a1a 0%, #151530 40%, #0a0a20 100%)",
    accentColor: "#818cf8",
    posterUrl: `${TMDB}/noUp0XOqIcmgefRnRZa1nhtRvWO.jpg`,
  },
  {
    id: "bio3",
    title: "Bohemian Rhapsody",
    year: 2018,
    trailerYoutubeId: "mP0VHJYFOAU",
    description:
      "The story of Freddie Mercury and the rock band Queen, leading up to their legendary Live Aid performance.",
    category: "Biography",
    rating: "PG-13",
    imdbRating: 7.9,
    posterGradient:
      "linear-gradient(135deg, #1a0000 0%, #350000 40%, #200010 100%)",
    accentColor: "#f59e0b",
    posterUrl: `${TMDB}/lHu1wtNaczFLHCDDTxiQRRgCbFz.jpg`,
  },
  // Marvel
  {
    id: "m1",
    title: "Avengers: Endgame",
    year: 2019,
    trailerYoutubeId: "TcMBFSGVi1c",
    description:
      "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions.",
    category: "Marvel",
    rating: "PG-13",
    imdbRating: 8.4,
    posterGradient:
      "linear-gradient(135deg, #1a0000 0%, #4a0000 40%, #2a0010 100%)",
    accentColor: "#e8172b",
    posterUrl: `${TMDB}/or06FN3Dka5tukK1e9sl16pB3iy.jpg`,
  },
  {
    id: "m2",
    title: "Spider-Man: No Way Home",
    year: 2021,
    trailerYoutubeId: "JfVOs4VSpmA",
    description:
      "Peter Parker seeks help from Doctor Strange after his identity as Spider-Man is revealed, opening the multiverse.",
    category: "Marvel",
    rating: "PG-13",
    imdbRating: 8.2,
    posterGradient:
      "linear-gradient(135deg, #000a1a 0%, #001540 40%, #000d28 100%)",
    accentColor: "#1a7bff",
    posterUrl: `${TMDB}/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg`,
  },
  {
    id: "m3",
    title: "Guardians of the Galaxy",
    year: 2014,
    trailerYoutubeId: "d96cjJhvlMA",
    description:
      "A group of intergalactic criminals must pull together to stop a fanatical warrior from destroying the universe.",
    category: "Marvel",
    rating: "PG-13",
    imdbRating: 8.0,
    posterGradient:
      "linear-gradient(135deg, #0a0020 0%, #1a0050 40%, #100030 100%)",
    accentColor: "#a855f7",
    posterUrl: `${TMDB}/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg`,
  },
  {
    id: "m4",
    title: "Black Panther",
    year: 2018,
    trailerYoutubeId: "xjDjIWPwcPU",
    description:
      "T'Challa returns to the kingdom of Wakanda to defend his people from a powerful enemy from within.",
    category: "Marvel",
    rating: "PG-13",
    imdbRating: 7.3,
    posterGradient:
      "linear-gradient(135deg, #050010 0%, #0e0028 40%, #080018 100%)",
    accentColor: "#8b5cf6",
    posterUrl: `${TMDB}/uxzzxijgPIY7slzFvMotPv8wjKA.jpg`,
  },
  {
    id: "m5",
    title: "Thor: Ragnarok",
    year: 2017,
    trailerYoutubeId: "ue80QwXMRHg",
    description:
      "Thor must escape the alien planet Sakaar and prevent Ragnarok — the destruction of his home world Asgard.",
    category: "Marvel",
    rating: "PG-13",
    imdbRating: 7.9,
    posterGradient:
      "linear-gradient(135deg, #1a0500 0%, #3a1000 40%, #201000 100%)",
    accentColor: "#f59e0b",
    posterUrl: `${TMDB}/rzRwTcFvttcN1gjkGofXO3hq7Zs.jpg`,
  },
  // DC
  {
    id: "dc1",
    title: "The Dark Knight",
    year: 2008,
    trailerYoutubeId: "EXeTwQWrcwY",
    description:
      "Batman faces the Joker, a criminal mastermind who plunges Gotham City into anarchy and chaos.",
    category: "DC",
    rating: "PG-13",
    imdbRating: 9.0,
    posterGradient:
      "linear-gradient(135deg, #000000 0%, #0a0a0a 40%, #050510 100%)",
    accentColor: "#4a9eff",
    posterUrl: `${TMDB}/qJ2tW6WMUDux911r6m7haRef0WH.jpg`,
  },
  {
    id: "dc2",
    title: "Man of Steel",
    year: 2013,
    trailerYoutubeId: "T6DJcgm3wNY",
    description:
      "Clark Kent becomes Superman and must decide whether to reveal himself to protect Earth from General Zod.",
    category: "DC",
    rating: "PG-13",
    imdbRating: 7.0,
    posterGradient:
      "linear-gradient(135deg, #00001a 0%, #000035 40%, #000020 100%)",
    accentColor: "#3b82f6",
    posterUrl: `${TMDB}/ubCnIzwsNOCZhLmODQjoTHhkRU.jpg`,
  },
  {
    id: "dc3",
    title: "Wonder Woman",
    year: 2017,
    trailerYoutubeId: "VSB4wGIdDwo",
    description:
      "Diana, princess of the Amazons, leaves her island to fight in World War I and discovers her true powers.",
    category: "DC",
    rating: "PG-13",
    imdbRating: 7.4,
    posterGradient:
      "linear-gradient(135deg, #1a0800 0%, #350f00 40%, #200a00 100%)",
    accentColor: "#f59e0b",
    posterUrl: `${TMDB}/imekS7f1OuHyUP2LAiTEM0zBzUz.jpg`,
  },
  {
    id: "dc4",
    title: "Aquaman",
    year: 2018,
    trailerYoutubeId: "WDqocGs6EFQ",
    description:
      "Arthur Curry, the human-born heir to the underwater kingdom of Atlantis, must reclaim his rightful throne.",
    category: "DC",
    rating: "PG-13",
    imdbRating: 6.9,
    posterGradient:
      "linear-gradient(135deg, #001020 0%, #002040 40%, #001530 100%)",
    accentColor: "#06b6d4",
    posterUrl: `${TMDB}/5Kg76ldv7VxeX9YlcQXiowHgdX6.jpg`,
  },
  // Star Wars
  {
    id: "sw1",
    title: "Star Wars: A New Hope",
    year: 1977,
    trailerYoutubeId: "vZ734NWnAHA",
    description:
      "Luke Skywalker joins rebel forces to save Princess Leia from the evil Darth Vader.",
    category: "Star Wars",
    rating: "PG",
    imdbRating: 8.6,
    posterGradient:
      "linear-gradient(135deg, #050408 0%, #110e1c 40%, #0a0810 100%)",
    accentColor: "#ffd700",
    posterUrl: `${TMDB}/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg`,
  },
  {
    id: "sw2",
    title: "The Empire Strikes Back",
    year: 1980,
    trailerYoutubeId: "JNwNXF9Y6kY",
    description:
      "The Rebel Alliance, under assault by the Empire, must flee while Luke Skywalker learns the ways of the Force from Yoda.",
    category: "Star Wars",
    rating: "PG",
    imdbRating: 8.7,
    posterGradient:
      "linear-gradient(135deg, #000408 0%, #060e18 40%, #020810 100%)",
    accentColor: "#60a5fa",
    posterUrl: `${TMDB}/2l05cFWJacyIsTpsqSgH0wQXe4V.jpg`,
  },
  {
    id: "sw3",
    title: "The Force Awakens",
    year: 2015,
    trailerYoutubeId: "erLk59H86ww",
    description:
      "Three decades after the defeat of the Empire, a new threat arises as a young scavenger discovers her connection to the Force.",
    category: "Star Wars",
    rating: "PG-13",
    imdbRating: 7.8,
    posterGradient:
      "linear-gradient(135deg, #050408 0%, #110e1c 40%, #0a0810 100%)",
    accentColor: "#f59e0b",
    posterUrl: `${TMDB}/wqnLdwVXoBjKibFRR5U3y0aDUhs.jpg`,
  },
  // Fantasy
  {
    id: "f1",
    title: "Lord of the Rings: Fellowship",
    year: 2001,
    trailerYoutubeId: "V75dMMIW2B4",
    description:
      "A meek Hobbit and a Fellowship of companions set out on a journey to destroy the One Ring.",
    category: "Fantasy",
    rating: "PG-13",
    imdbRating: 8.8,
    posterGradient:
      "linear-gradient(135deg, #080a00 0%, #181c00 40%, #0f1200 100%)",
    accentColor: "#8b6914",
    posterUrl: `${TMDB}/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg`,
  },
  {
    id: "f2",
    title: "Harry Potter and the Sorcerer's Stone",
    year: 2001,
    trailerYoutubeId: "VyHV0BRtdxo",
    description:
      "An orphan boy discovers he is a wizard and enrolls in Hogwarts School of Witchcraft and Wizardry.",
    category: "Fantasy",
    rating: "PG",
    imdbRating: 7.6,
    posterGradient:
      "linear-gradient(135deg, #0a0518 0%, #1a0e35 40%, #0f0820 100%)",
    accentColor: "#a78bfa",
    posterUrl: `${TMDB}/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg`,
  },
  {
    id: "f3",
    title: "The Hobbit: An Unexpected Journey",
    year: 2012,
    trailerYoutubeId: "SDnYMbYB-nU",
    description:
      "Bilbo Baggins is swept on an epic quest with Gandalf and a company of dwarves to reclaim the Lonely Mountain.",
    category: "Fantasy",
    rating: "PG-13",
    imdbRating: 7.8,
    posterGradient:
      "linear-gradient(135deg, #0a0800 0%, #201800 40%, #150f00 100%)",
    accentColor: "#d97706",
    posterUrl: `${TMDB}/xQCzHU0dBNmk2kMZDw2VJOHjOAy.jpg`,
  },
  // Sci-Fi
  {
    id: "sf1",
    title: "The Matrix",
    year: 1999,
    trailerYoutubeId: "vKQi3bBA1y8",
    description:
      "A computer hacker learns about the true nature of his reality and his role in the war against its controllers.",
    category: "Sci-Fi",
    rating: "R",
    imdbRating: 8.7,
    posterGradient:
      "linear-gradient(135deg, #000800 0%, #001500 40%, #000d00 100%)",
    accentColor: "#00ff41",
    posterUrl: `${TMDB}/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg`,
  },
  {
    id: "sf2",
    title: "Avatar",
    year: 2009,
    trailerYoutubeId: "5PSNL1qE6VY",
    description:
      "A paraplegic marine dispatched to the moon Pandora becomes torn between his orders and protecting his home.",
    category: "Sci-Fi",
    rating: "PG-13",
    imdbRating: 7.9,
    posterGradient:
      "linear-gradient(135deg, #000a10 0%, #001a20 40%, #000d18 100%)",
    accentColor: "#00e5ff",
    posterUrl: `${TMDB}/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg`,
  },
  {
    id: "sf3",
    title: "Jurassic Park",
    year: 1993,
    trailerYoutubeId: "lc0UehYemQA",
    description:
      "A paleontologist touring an almost-complete theme park is tasked with protecting kids after dinosaurs run loose.",
    category: "Sci-Fi",
    rating: "PG-13",
    imdbRating: 8.2,
    posterGradient:
      "linear-gradient(135deg, #000a00 0%, #001800 40%, #001000 100%)",
    accentColor: "#22c55e",
    posterUrl: `${TMDB}/9i92L0sQKOlIyvBsPXXbzCBXwNE.jpg`,
  },
  {
    id: "sf4",
    title: "Inception",
    year: 2010,
    trailerYoutubeId: "YoHD9XEInc0",
    description:
      "A thief who steals corporate secrets through dream-sharing is given the task of planting an idea into a CEO's mind.",
    category: "Sci-Fi",
    rating: "PG-13",
    imdbRating: 8.8,
    posterGradient:
      "linear-gradient(135deg, #050510 0%, #0e0e28 40%, #080818 100%)",
    accentColor: "#6366f1",
    posterUrl: `${TMDB}/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg`,
  },
  {
    id: "sf5",
    title: "Dune",
    year: 2021,
    trailerYoutubeId: "8g18jFHCLXk",
    description:
      "A noble family's son journeys to the most dangerous planet in the universe to ensure the future of his people.",
    category: "Sci-Fi",
    rating: "PG-13",
    imdbRating: 8.0,
    posterGradient:
      "linear-gradient(135deg, #1a1000 0%, #302000 40%, #201500 100%)",
    accentColor: "#f59e0b",
    posterUrl: `${TMDB}/d5NXSklpcvkfGUFbdGnITLZBzjP.jpg`,
  },
  // Action
  {
    id: "ac1",
    title: "Top Gun: Maverick",
    year: 2022,
    trailerYoutubeId: "giXco2jaZ_4",
    description:
      "After thirty years, Maverick is still pushing the envelope as a top naval aviator while confronting ghosts of his past.",
    category: "Action",
    rating: "PG-13",
    imdbRating: 8.3,
    posterGradient:
      "linear-gradient(135deg, #000820 0%, #001030 40%, #000a1a 100%)",
    accentColor: "#60a5fa",
    posterUrl: `${TMDB}/62HCnUTziyWcpDaBO2i1DX17ljH.jpg`,
  },
  {
    id: "ac2",
    title: "John Wick",
    year: 2014,
    trailerYoutubeId: "C0BMx-qxsP4",
    description:
      "An ex-hitman comes out of retirement to track down the gangsters who killed his puppy and stole his car.",
    category: "Action",
    rating: "R",
    imdbRating: 7.4,
    posterGradient:
      "linear-gradient(135deg, #050010 0%, #0f0025 40%, #080018 100%)",
    accentColor: "#fbbf24",
    posterUrl: `${TMDB}/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg`,
  },
  {
    id: "ac3",
    title: "Mission: Impossible – Fallout",
    year: 2018,
    trailerYoutubeId: "wb49-oV0F78",
    description:
      "Ethan Hunt races against time after a mission goes wrong, and must prevent a global catastrophe.",
    category: "Action",
    rating: "PG-13",
    imdbRating: 7.7,
    posterGradient:
      "linear-gradient(135deg, #001010 0%, #002020 40%, #001518 100%)",
    accentColor: "#10b981",
    posterUrl: `${TMDB}/AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg`,
  },
  {
    id: "ac4",
    title: "Mad Max: Fury Road",
    year: 2015,
    trailerYoutubeId: "hEJnMQG9ev8",
    description:
      "In a post-apocalyptic wasteland, Max teams up with Furiosa to flee a tyrant and a horde of followers.",
    category: "Action",
    rating: "R",
    imdbRating: 8.1,
    posterGradient:
      "linear-gradient(135deg, #1a0800 0%, #3a1000 40%, #200800 100%)",
    accentColor: "#f97316",
    posterUrl: `${TMDB}/kqjL17yufvn9OVLyXYpvtyrFfak.jpg`,
  },
  // Space
  {
    id: "sp1",
    title: "Interstellar",
    year: 2014,
    trailerYoutubeId: "zSWdZVtXT7E",
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    category: "Space",
    rating: "PG-13",
    imdbRating: 8.7,
    posterGradient:
      "linear-gradient(135deg, #000820 0%, #001440 40%, #000d30 100%)",
    accentColor: "#4a9eff",
    posterUrl: `${TMDB}/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg`,
  },
  {
    id: "sp2",
    title: "Gravity",
    year: 2013,
    trailerYoutubeId: "OiTiKOy59o4",
    description:
      "Two astronauts work together to survive after an accident leaves them stranded in space.",
    category: "Space",
    rating: "PG-13",
    imdbRating: 7.7,
    posterGradient:
      "linear-gradient(135deg, #000510 0%, #000d20 40%, #000818 100%)",
    accentColor: "#93c5fd",
    posterUrl: `${TMDB}/pwTvoBMR5S03xlKpHzRVMnI22ZS.jpg`,
  },
  {
    id: "sp3",
    title: "Apollo 13",
    year: 1995,
    trailerYoutubeId: "KtEIMC58B1o",
    description:
      "NASA must devise a strategy to return Apollo 13 safely to Earth after the spacecraft undergoes a critical failure.",
    category: "Space",
    rating: "PG",
    imdbRating: 7.7,
    posterGradient:
      "linear-gradient(135deg, #001020 0%, #002040 40%, #001530 100%)",
    accentColor: "#38bdf8",
    posterUrl: `${TMDB}/tHKcObzTGVkbEJfS7o5wWBGASAD.jpg`,
  },
];

export const CATEGORIES = [
  "All",
  "Indian",
  "Indian Science",
  "Marvel",
  "DC",
  "Star Wars",
  "Fantasy",
  "Sci-Fi",
  "Action",
  "Science",
  "Space",
  "Biography",
  "Silver Oak",
];

export const FEATURED_MOVIE =
  FALLBACK_MOVIES.find((m) => m.id === "m1") ?? FALLBACK_MOVIES[0];
