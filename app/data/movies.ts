export interface Movie {
  id: number;
  title: string;
  genre: string;
  year: number;
  rating: number;
  isWatched: boolean;
  image: string;

  description: string;
  whyTop: string;
  facts: string[];
}

export const movies: Movie[] = [
  {
    id: 1,
    title: "Inception",
    genre: "Sci-Fi",
    year: 2010,
    rating: 5,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/8IB2e4r4oVhHnANbnm7O3Tj6tF8.jpg",
    description: "A thief enters dreams to steal secrets and plant ideas.",
    whyTop: "Mind-bending concept and perfect storytelling.",
    facts: ["Directed by Christopher Nolan", "Uses practical effects heavily", "Famous spinning top ending"]
  },
  {
    id: 2,
    title: "Interstellar",
    genre: "Sci-Fi",
    year: 2014,
    rating: 5,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    description: "A team travels through a wormhole to save humanity.",
    whyTop: "Emotional and scientifically grounded space epic.",
    facts: ["Consulted real physicist Kip Thorne", "Features real black hole rendering", "Hans Zimmer soundtrack"]
  },
  {
    id: 3,
    title: "The Dark Knight",
    genre: "Action",
    year: 2008,
    rating: 5,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description: "Batman faces Joker in Gotham's chaos.",
    whyTop: "One of the best villain performances ever.",
    facts: ["Heath Ledger’s Joker", "IMAX scenes", "Gritty realism tone"]
  },
  {
    id: 4,
    title: "Dune",
    genre: "Sci-Fi",
    year: 2021,
    rating: 4,
    isWatched: false,
    image: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    description: "A young noble must survive desert politics and prophecy.",
    whyTop: "Massive world-building and visuals.",
    facts: ["Based on Frank Herbert novel", "Filmed in deserts of Jordan", "Oscar-winning cinematography"]
  },
  {
    id: 5,
    title: "Fight Club",
    genre: "Drama",
    year: 1999,
    rating: 5,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg",
    description: "A man creates an underground fight movement.",
    whyTop: "Twist ending and psychological depth.",
    facts: ["Based on Chuck Palahniuk novel", "Cult classic", "Twist ending widely discussed"]
  },
  {
    id: 6,
    title: "The Batman",
    genre: "Action",
    year: 2022,
    rating: 4,
    isWatched: false,
    image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    description: "Batman investigates corruption in Gotham.",
    whyTop: "Dark detective tone.",
    facts: ["Robert Pattinson as Batman", "Noir-inspired style", "Riddler-focused story"]
  },
  {
    id: 7,
    title: "Whiplash",
    genre: "Drama",
    year: 2014,
    rating: 5,
    isWatched: true,
    image: "https://i.pinimg.com/originals/68/c6/fc/68c6fc8b474b0a311e6bf42017127290.jpg",
    description: "A drummer pushes himself under a brutal instructor.",
    whyTop: "Intense psychological performance battle.",
    facts: ["J.K. Simmons won Oscar", "Minimal CGI", "Jazz-focused story"]
  },
  {
    id: 8,
    title: "Avatar",
    genre: "Sci-Fi",
    year: 2009,
    rating: 4,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
    description: "Humans invade an alien world for resources.",
    whyTop: "Revolutionary CGI visuals.",
    facts: ["Highest-grossing film (at release)", "Motion capture innovation", "Pandora world design"]
  },
  {
    id: 9,
    title: "Avengers: Endgame",
    genre: "Action",
    year: 2019,
    rating: 5,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    description: "Heroes unite to reverse Thanos' snap.",
    whyTop: "Epic conclusion to 10-year storyline.",
    facts: ["22-movie build-up", "Portal scene iconic", "Time travel plot"]
  },
  {
    id: 10,
    title: "Joker",
    genre: "Drama",
    year: 2019,
    rating: 5,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    description: "A failed comedian becomes Gotham’s villain.",
    whyTop: "Deep character study of mental collapse.",
    facts: ["Joaquin Phoenix Oscar win", "Low budget success", "Controversial themes"]
  },

  {
    id: 11,
    title: "Parasite",
    genre: "Thriller",
    year: 2019,
    rating: 5,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    description: "A poor family infiltrates a wealthy household.",
    whyTop: "Masterclass social commentary.",
    facts: ["First non-English Best Picture Oscar", "Bong Joon-ho director", "Genre-blending film"]
  },
  {
    id: 12,
    title: "Gladiator",
    genre: "Action",
    year: 2000,
    rating: 5,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    description: "A betrayed general seeks revenge in Rome.",
    whyTop: "Powerful revenge story.",
    facts: ["Russell Crowe lead role", "Oscar winner", "Iconic arena scenes"]
  },
  {
    id: 13,
    title: "The Matrix",
    genre: "Sci-Fi",
    year: 1999,
    rating: 5,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    description: "A hacker discovers reality is a simulation.",
    whyTop: "Philosophical action revolution.",
    facts: ["Bullet time effect", "Red pill/blue pill concept", "Cyberpunk style"]
  },
  {
    id: 14,
    title: "Tenet",
    genre: "Sci-Fi",
    year: 2020,
    rating: 4,
    isWatched: false,
    image: "https://image.tmdb.org/t/p/w500/k68nPLbIST6NP96JmTxmZijEvCA.jpg",
    description: "Time inversion is used to prevent global disaster.",
    whyTop: "Complex time mechanics.",
    facts: ["Nolan's most complex film", "Practical effects heavy", "Reverse action scenes"]
  },
  {
    id: 15,
    title: "Oppenheimer",
    genre: "Drama",
    year: 2023,
    rating: 5,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
    description: "Story of the man behind the atomic bomb.",
    whyTop: "Powerful historical storytelling.",
    facts: ["Shot partly in IMAX", "No CGI explosion scene", "Nolan-directed"]
  },

  {
    id: 16,
    title: "The Godfather",
    genre: "Drama",
    year: 1972,
    rating: 5,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    description: "A mafia family’s rise and struggles.",
    whyTop: "Greatest mafia film ever made.",
    facts: ["Marlon Brando iconic role", "Oscar winner", "Cultural masterpiece"]
  },
  {
    id: 17,
    title: "The Godfather Part II",
    genre: "Drama",
    year: 1974,
    rating: 5,
    isWatched: false,
    image: "https://image.tmdb.org/t/p/w500/hek3koDUyRQk7FIhPXsa6mT2Zc3.jpg",
    description: "Parallel story of Vito and Michael Corleone.",
    whyTop: "Rare sequel that surpasses original.",
    facts: ["Dual timeline storytelling", "Al Pacino performance", "Oscar Best Picture"]
  },
  {
    id: 18,
    title: "Iron Man",
    genre: "Action",
    year: 2008,
    rating: 4,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg",
    description: "A billionaire builds a powered suit to fight evil.",
    whyTop: "Started the MCU.",
    facts: ["Robert Downey Jr comeback", "First MCU film", "Improvised dialogue scenes"]
  },
  {
    id: 19,
    title: "Thor: Ragnarok",
    genre: "Action",
    year: 2017,
    rating: 4,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg",
    description: "Thor must escape a planet and save Asgard.",
    whyTop: "Fun tone change for Thor.",
    facts: ["Directed by Taika Waititi", "Colorful visual style", "Hulk vs Thor arena fight"]
  },
  {
    id: 20,
    title: "Black Panther",
    genre: "Action",
    year: 2018,
    rating: 4,
    isWatched: false,
    image: "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg",
    description: "Wakanda's king defends his throne.",
    whyTop: "Cultural impact and visuals.",
    facts: ["Afrofuturism design", "Oscar nominations", "Wakanda world-building"]
  },

  {
    id: 21,
    title: "Shutter Island",
    genre: "Thriller",
    year: 2010,
    rating: 5,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/4GDy0PHYX3VRXUtwK5ysFbg3kEx.jpg",
    description: "A detective investigates a mental hospital mystery.",
    whyTop: "Twist ending mind game.",
    facts: ["Directed by Scorsese", "Psychological thriller", "Unreliable narration"]
  },
  {
    id: 22,
    title: "Se7en",
    genre: "Thriller",
    year: 1995,
    rating: 5,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/6yoghtyTpznpBik8EngEmJskVUO.jpg",
    description: "Two detectives hunt a serial killer using sins.",
    whyTop: "Dark and disturbing atmosphere.",
    facts: ["Famous 'what’s in the box' scene", "Rainy city setting", "Brad Pitt & Morgan Freeman"]
  },
  {
    id: 23,
    title: "Prisoners",
    genre: "Thriller",
    year: 2013,
    rating: 5,
    isWatched: false,
    image: "https://image.tmdb.org/t/p/w500/uhviyknTT5cEQXbn6vWIqfM4vGm.jpg",
    description: "A father searches for his missing daughter.",
    whyTop: "Intense moral dilemma.",
    facts: ["Directed by Denis Villeneuve", "Dark tone", "Jake Gyllenhaal performance"]
  },
  {
    id: 24,
    title: "Her",
    genre: "Sci-Fi",
    year: 2013,
    rating: 4,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/eCOtqtfvn7mxGl6nfmq4b1exJRc.jpg",
    description: "A man falls in love with AI assistant.",
    whyTop: "Unique emotional sci-fi.",
    facts: ["Scarlett Johansson voice role", "Futuristic minimal design", "Explores loneliness"]
  },
  {
    id: 25,
    title: "La La Land",
    genre: "Romance",
    year: 2016,
    rating: 5,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
    description: "A musician and actress chase dreams in LA.",
    whyTop: "Beautiful music and visuals.",
    facts: ["Modern musical film", "Oscar controversy ending", "Ryan Gosling piano training"]
  },

  {
    id: 26,
    title: "Titanic",
    genre: "Romance",
    year: 1997,
    rating: 5,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    description: "A love story aboard a doomed ship.",
    whyTop: "Iconic romance tragedy.",
    facts: ["Based on real ship disaster", "Jack & Rose story", "Huge box office success"]
  },
  {
    id: 27,
    title: "The Notebook",
    genre: "Romance",
    year: 2004,
    rating: 4,
    isWatched: false,
    image: "https://image.tmdb.org/t/p/w500/qom1SZSENdmHFNZBXbtJAU0WTlC.jpg",
    description: "A couple’s love story across decades.",
    whyTop: "Classic emotional romance.",
    facts: ["Based on Nicholas Sparks novel", "Rain kiss scene iconic", "Memory loss theme"]
  },
  {
    id: 28,
    title: "Mad Max: Fury Road",
    genre: "Action",
    year: 2015,
    rating: 5,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg",
    description: "A woman escapes a tyrant in a desert chase.",
    whyTop: "Non-stop action masterpiece.",
    facts: ["Practical stunt driving", "Minimal dialogue", "Award-winning visuals"]
  },
  {
    id: 29,
    title: "John Wick",
    genre: "Action",
    year: 2014,
    rating: 4,
    isWatched: true,
    image: "https://i.pinimg.com/originals/44/62/5b/44625b9914eb369e69f29a2be6ec4c96.jpg",
    description: "An assassin seeks revenge for his dog.",
    whyTop: "Clean, stylish action choreography.",
    facts: ["Gun-fu fighting style", "Keanu Reeves training", "Expanded franchise"]
  },
  {
    id: 30,
    title: "Deadpool",
    genre: "Action",
    year: 2016,
    rating: 4,
    isWatched: true,
    image: "https://image.tmdb.org/t/p/w500/3E53WEZJqP6aM84D8CckXx4pIHw.jpg",
    description: "A mercenary gains healing powers and humor.",
    whyTop: "Comedy + superhero chaos.",
    facts: ["Breaks fourth wall", "R-rated superhero film", "Ryan Reynolds passion project"]
  }
];