import React, { createContext, useState } from "react";
import chartData from "./chartData";
import dates from "./dates";
import matches from "./matches";
import posts from "./data";

// Matches and blog posts used to be loaded from http://81.95.232.205:8007.
// That server is gone, and an https site can't call an http API anyway
// (the browser blocks it as mixed content), so the data now lives in the project.
const Context = createContext();

const ContextProvider = ({ children }) => {
  const [game, setGame] = useState(matches);
  const [blog, setBlog] = useState(posts);
  const [date] = useState(chartData);
  const [people] = useState(dates);
  const name = "";

  return (
    <Context.Provider value={{ game, setGame, name, people, date, blog, setBlog }}>
      {children}
    </Context.Provider>
  );
};

export { ContextProvider, Context };
