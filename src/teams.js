// Demo teams. Each emblem is drawn in code (components/TeamLogo):
// a shield in the team's two colors with a symbol on it.

export const SYMBOLS = [
  { value: "owl", label: "Owl" },
  { value: "fox", label: "Fox" },
  { value: "claw", label: "Claw" },
  { value: "bolt", label: "Lightning" },
  { value: "target", label: "Crosshair" },
  { value: "stripes", label: "Tiger stripes" },
  { value: "wings", label: "Wings" },
  { value: "snake", label: "Snake" },
  { value: "crown", label: "Crown" },
  { value: "star", label: "Star" },
];

const teams = [
  { id: "night-owls", name: "Night Owls", symbol: "owl", colors: ["#2b1d7a", "#7b5cff"] },
  { id: "red-foxes", name: "Red Foxes", symbol: "fox", colors: ["#9f1d16", "#ff7a3d"] },
  { id: "iron-wolves", name: "Iron Wolves", symbol: "claw", colors: ["#2c333d", "#94a3b8"] },
  { id: "storm-riders", name: "Storm Riders", symbol: "bolt", colors: ["#0b3d86", "#38bdf8"] },
  { id: "sky-hunters", name: "Sky Hunters", symbol: "target", colors: ["#065f50", "#34d399"] },
  { id: "neon-tigers", name: "Neon Tigers", symbol: "stripes", colors: ["#b13a07", "#fbbf24"] },
  { id: "desert-eagles", name: "Desert Eagles", symbol: "wings", colors: ["#7a4a10", "#f5c46b"] },
  { id: "black-mamba", name: "Black Mamba", symbol: "snake", colors: ["#0b0f17", "#22c55e"] },
];

export default teams;
