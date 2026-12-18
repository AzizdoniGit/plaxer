// Demo match data.
// Earlier it came from the server http://81.95.232.205:8007/Komandalar/,
// which no longer responds, so the site now keeps the data itself.
// category: "CSGO" | "DOTA" | "FORTNITE" | "PUBG" (same values as in data.js)

const matches = [
  {
    id: 1,
    category: "CSGO",
    title: "Winter Cup — Semifinal",
    day: 12,
    team1: { name: "Night Owls", score: 16 },
    team2: { name: "Red Foxes", score: 12 },
  },
  {
    id: 2,
    category: "DOTA",
    title: "Ancient League — Group A",
    day: 14,
    team1: { name: "Iron Wolves", score: 2 },
    team2: { name: "Storm Riders", score: 1 },
  },
  {
    id: 3,
    category: "FORTNITE",
    title: "Battle Royale Night — Round 3",
    day: 15,
    team1: { name: "Sky Hunters", score: 9 },
    team2: { name: "Neon Tigers", score: 7 },
  },
  {
    id: 4,
    category: "PUBG",
    title: "Erangel Clash — Final",
    day: 18,
    team1: { name: "Desert Eagles", score: 3 },
    team2: { name: "Black Mamba", score: 2 },
  },
  {
    id: 5,
    category: "CSGO",
    title: "Winter Cup — Final",
    day: 20,
    team1: { name: "Night Owls", score: 2 },
    team2: { name: "Iron Wolves", score: 1 },
  },
  {
    id: 6,
    category: "DOTA",
    title: "Ancient League — Playoffs",
    day: 22,
    team1: { name: "Storm Riders", score: 2 },
    team2: { name: "Neon Tigers", score: 0 },
  },
];

export default matches;
