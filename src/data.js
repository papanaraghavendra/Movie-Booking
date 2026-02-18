// Real poster URLs from Wikipedia/Official sources

export const cities = [
  { id: 1, name: "Hyderabad" },
  { id: 2, name: "Bangalore" },
  { id: 3, name: "Mumbai" },
  { id: 4, name: "Delhi" },
  { id: 5, name: "Chennai" },
  { id: 6, name: "Pune" },
  { id: 7, name: "Kolkata" }
];

export const movies = [
  {
    id: 1,
    title: "Salaar: Part 1 - Ceasefire",
    year: 2023,
    rating: 8.5,
    language: "Telugu",
    poster: "https://upload.wikimedia.org/wikipedia/en/a/a6/Salaar_Part_1_%E2%80%93_Ceasefire.jpg",
    trailerUrl: "https://youtu.be/4GPvYMKtrtI",
    cities: [1, 2, 3, 5, 6]
  },
  {
    id: 2,
    title: "Animal",
    year: 2023,
    rating: 8.2,
    language: "Hindi",
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/9/90/Animal_%282023_film%29_poster.jpg/250px-Animal_%282023_film%29_poster.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=8FkLRUJj-o0",
    cities: [1, 2, 3, 4, 7]
  },
  {
    id: 3,
    title: "Dune: Part Two",
    year: 2024,
    rating: 9.0,
    language: "English",
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/5/52/Dune_Part_Two_poster.jpeg/250px-Dune_Part_Two_poster.jpeg",
    trailerUrl: "https://www.youtube.com/watch?v=BzliolexzrI",
    cities: [1, 2, 3, 4, 5, 6, 7]
  },
  {
    id: 4,
    title: "Fighter",
    year: 2024,
    rating: 7.8,
    language: "Hindi",
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/d/df/Fighter_film_teaser.jpg/250px-Fighter_film_teaser.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=lAVYll_wBeY",
    cities: [1, 3, 4, 6]
  },
  {
    id: 5,
    title: "Hanu-Man",
    year: 2024,
    rating: 8.8,
    language: "Telugu",
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/b/bb/Hanu_Man_film_Release_poster.jpeg/250px-Hanu_Man_film_Release_poster.jpeg",
    trailerUrl: "https://youtu.be/Oqvly3MvlXA",
    cities: [1, 2, 5, 7]
  },
  {
    id: 6,
    title: "Kalki 2898 AD",
    year: 2024,
    rating: 9.2,
    language: "Telugu",
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/Kalki_2898_AD.jpg/250px-Kalki_2898_AD.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=aninoDcPWo4",
    cities: [1, 2, 3, 4, 5, 6]
  },
  {
    id: 8,
    title: "Deadpool & Wolverine",
    year: 2024,
    rating: 8.9,
    language: "English",
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/Deadpool_%26_Wolverine_poster.jpg/250px-Deadpool_%26_Wolverine_poster.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=sMVIBr-7hgE",
    cities: [1, 2, 3, 4, 5, 7]
  },
  {
    id: 9,
    title: "Stree 2",
    year: 2024,
    rating: 8.4,
    language: "Hindi",
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/a/a1/Stree_2.jpg/250px-Stree_2.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=KVnheXywIbY",
    cities: [1, 3, 4, 5, 6]
  },
  {
    id: 10,
    title: "Devara",
    year: 2024,
    rating: 8.7,
    language: "Telugu",
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f0/Devara_Part_1.jpg/250px-Devara_Part_1.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=nB2ldeVAX9U",
    cities: [1, 2, 5, 7]
  }
];

export const cinemas = {
  1: [ // Hyderabad
    { id: 1, name: "PVR: Inorbit Cyberabad", location: "Hitech City" },
    { id: 2, name: "INOX: GVK One", location: "Banjara Hills" },
    { id: 3, name: "Prasads Multiplex", location: "Necklace Road" }
  ],
  2: [ // Bangalore
    { id: 5, name: "INOX: Mantri Square", location: "Malleshwaram" },
    { id: 12, name: "PVR: Orion Mall", location: "Rajajinagar" },
    { id: 13, name: "Cinepolis: Nexus Koramangala", location: "Koramangala" }
  ],
  3: [ // Mumbai
    { id: 6, name: "PVR: Icon", location: "Andheri West" },
    { id: 14, name: "INOX: R-City", location: "Ghatkopar" }
  ],
  4: [ // Delhi
    { id: 9, name: "Sheila Theatre", location: "Paharganj" },
    { id: 15, name: "PVR: Select Citywalk", location: "Saket" }
  ],
  5: [ // Chennai
    { id: 10, name: "Sathyam Cinemas", location: "Royapettah" },
    { id: 11, name: "Escape Cinemas", location: "Express Avenue" },
    { id: 16, name: "SPI: Luxe", location: "Phoenix Marketcity" }
  ],
  6: [ // Pune
    { id: 17, name: "PVR: Phoenix Marketcity", location: "Viman Nagar" },
    { id: 18, name: "INOX: Bund Garden", location: "Bund Garden" }
  ],
  7: [ // Kolkata
    { id: 19, name: "INOX: South City", location: "Jadavpur" },
    { id: 20, name: "PVR: Mani Square", location: "Kankurgachi" }
  ]
};

export const timings = ["10:00 AM", "1:30 PM", "4:30 PM", "7:30 PM", "10:30 PM"];

export const getOccupiedSeats = () => {
  const occupied = [];
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const cols = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  // Randomly occupy 10-15 seats
  const count = Math.floor(Math.random() * 6) + 10;

  for (let i = 0; i < count; i++) {
    const row = rows[Math.floor(Math.random() * rows.length)];
    const col = cols[Math.floor(Math.random() * cols.length)];
    const seatId = `${row}${col}`;
    if (!occupied.includes(seatId)) {
      occupied.push(seatId);
    }
  }
  return occupied;
};
