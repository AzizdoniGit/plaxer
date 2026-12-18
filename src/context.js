import React, { createContext, useState, useEffect, useCallback } from "react";
import chartData from "./chartData";
import dates from "./dates";
import defaultMatches from "./matches";
import defaultTeams from "./teams";
import posts from "./data";

// Matches and blog posts used to be loaded from http://81.95.232.205:8007.
// That server is gone, and an https site can't call an http API anyway
// (the browser blocks it as mixed content), so the data now lives in the project.
//
// The admin panel edits teams and matches. There is no backend, so the edits
// are saved in this browser (localStorage) — a demo of how the admin works.

export const GAMES = [
  { value: "CSGO", label: "CS:GO" },
  { value: "DOTA", label: "DOTA 2" },
  { value: "FORTNITE", label: "FORTNITE" },
  { value: "PUBG", label: "PUBG" },
];

const TEAMS_KEY = "plaxer.teams.v1";
const MATCHES_KEY = "plaxer.matches.v1";

function load(key, fallback) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return Array.isArray(saved) ? saved : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // private mode or full storage: the edits just won't survive a reload
  }
}

const Context = createContext();

const ContextProvider = ({ children }) => {
  const [teams, setTeams] = useState(() => load(TEAMS_KEY, defaultTeams));
  const [game, setGame] = useState(() => load(MATCHES_KEY, defaultMatches));
  const [blog, setBlog] = useState(posts);
  const [date] = useState(chartData);
  const [people] = useState(dates);
  const name = "";

  useEffect(() => save(TEAMS_KEY, teams), [teams]);
  useEffect(() => save(MATCHES_KEY, game), [game]);

  const teamById = useCallback((id) => teams.find((t) => t.id === id), [teams]);

  const resetDemo = () => {
    setTeams(defaultTeams);
    setGame(defaultMatches);
  };

  return (
    <Context.Provider
      value={{ game, setGame, teams, setTeams, teamById, resetDemo, name, people, date, blog, setBlog }}
    >
      {children}
    </Context.Provider>
  );
};

export { ContextProvider, Context };
