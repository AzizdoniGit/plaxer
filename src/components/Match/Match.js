import React, { useContext, useState } from "react";
import { Context } from "../../context";
import "./match.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTwitch } from "@fortawesome/free-brands-svg-icons";
import TeamLogo from "../TeamLogo/TeamLogo";

const FILTERS = [
  { label: "All", value: "ALL" },
  { label: "CS:GO", value: "CSGO" },
  { label: "DOTA 2", value: "DOTA" },
  { label: "FORTNITE", value: "FORTNITE" },
  { label: "PUBG", value: "PUBG" },
];

const PAGE = 3;

// side = { id, score }; the team itself (name, emblem) comes from the teams list
const TeamCard = ({ side, team }) => (
  <div className="parent-card">
    <TeamLogo team={team} size={76} className="match-team-logo" />
    <h3 className="subtitle--main-match-components">{team ? team.name : "TBD"}</h3>
    <h3 className="text--main-match-components">{side.score}</h3>
  </div>
);

const Match = () => {
  const { game, teamById } = useContext(Context);
  const [category, setCategory] = useState("ALL");
  const [visible, setVisible] = useState(PAGE);

  const list = category === "ALL" ? game : game.filter((m) => m.category === category);
  const slice = list.slice(0, visible);

  const choose = (value) => {
    setCategory(value);
    setVisible(PAGE);
  };

  return (
    <div className="continer">
      <div className="parent-match">
        <div>
          <div className="second-parent-of-match-component">
            <h1>Latest matches</h1>
            <div className="parent-of-buttons">
              {FILTERS.map((f, i) => (
                <div className="btn-parent" key={f.value}>
                  <button
                    onClick={() => choose(f.value)}
                    className={`btn-match-component${category === f.value ? " is-active" : ""}`}
                  >
                    {f.label}
                  </button>
                  {i < FILTERS.length - 1 && <span className="span-of-border">/</span>}
                </div>
              ))}
            </div>
          </div>

          {slice.map((el) => (
            <div className="parent-of-map" key={el.id}>
              <div>
                <div className="parent-main-match-container">
                  <div className="prent-card-parent">
                    <TeamCard side={el.team1} team={teamById(el.team1.id)} />
                    <h2 className="vs-code-title">VS</h2>
                    <TeamCard side={el.team2} team={teamById(el.team2.id)} />
                  </div>
                  <div className="parent-two-titles">
                    <h1 className="h1-text-match">{el.title}</h1>
                    <p className="p-title-match">DECEMBER {el.day} 4:00 PM</p>
                  </div>
                </div>
              </div>
              <div className="card-components-btn-match">
                <button className="btn-twitch-card-match">
                  <FontAwesomeIcon className="twitch-match-icon" icon={faTwitch} />
                  twitch stream
                </button>
              </div>
            </div>
          ))}

          {visible < list.length && (
            <div className="parent-load-more-btn">
              <button onClick={() => setVisible(visible + PAGE)} className="btn-load-more-blog">
                Load More
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Match;
