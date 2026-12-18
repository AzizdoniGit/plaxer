// Demo match data.
// Earlier it came from the server http://81.95.232.205:8007/Komandalar/,
// which no longer responds, so the site now keeps the data itself.
// team1 / team2 point to teams.js by id.
// category: "CSGO" | "DOTA" | "FORTNITE" | "PUBG" (same values as in data.js)

const matches = [
  {
    id: 1,
    category: "CSGO",
    title: "Winter Cup — Semifinal",
    day: 12,
    team1: { id: "night-owls", score: 16 },
    team2: { id: "red-foxes", score: 12 },
  },
  {
    id: 2,
    category: "DOTA",
    title: "Ancient League — Group A",
    day: 14,
    team1: { id: "iron-wolves", score: 2 },
    team2: { id: "storm-riders", score: 1 },
  },
  {
    id: 3,
    category: "FORTNITE",
    title: "Battle Royale Night — Round 3",
    day: 15,
    team1: { id: "sky-hunters", score: 9 },
    team2: { id: "neon-tigers", score: 7 },
  },
  {
    id: 4,
    category: "PUBG",
    title: "Erangel Clash — Final",
    day: 18,
    team1: { id: "desert-eagles", score: 3 },
    team2: { id: "black-mamba", score: 2 },
  },
  {
    id: 5,
    category: "CSGO",
    title: "Winter Cup — Final",
    day: 20,
    team1: { id: "night-owls", score: 2 },
    team2: { id: "iron-wolves", score: 1 },
  },
  {
    id: 6,
    category: "DOTA",
    title: "Ancient League — Playoffs",
    day: 22,
    team1: { id: "storm-riders", score: 2 },
    team2: { id: "neon-tigers", score: 0 },
  },
];

export default matches;
