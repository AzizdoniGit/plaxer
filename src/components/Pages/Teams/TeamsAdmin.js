import React, { useContext, useState } from "react";
import { Context } from "../../../context";
import { SYMBOLS } from "../../../teams";
import TeamLogo from "../../TeamLogo/TeamLogo";
import "../admin-pages.scss";

const EMPTY = { name: "", symbol: "owl", colors: ["#2b1d7a", "#7b5cff"] };

const makeId = (name) =>
  `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "team"}-${Date.now().toString(36)}`;

const TeamsAdmin = () => {
  const { teams, setTeams, game, setGame } = useContext(Context);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null); // id of the team being edited
  const [error, setError] = useState("");

  const matchesOf = (id) => game.filter((m) => m.team1.id === id || m.team2.id === id).length;

  const cancel = () => {
    setEditing(null);
    setForm(EMPTY);
    setError("");
  };

  const submit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) return setError("Enter a team name.");
    const taken = teams.some((t) => t.name.toLowerCase() === name.toLowerCase() && t.id !== editing);
    if (taken) return setError("A team with this name already exists.");

    if (editing) {
      setTeams(teams.map((t) => (t.id === editing ? { ...t, name, symbol: form.symbol, colors: form.colors } : t)));
    } else {
      setTeams([...teams, { id: makeId(name), name, symbol: form.symbol, colors: form.colors }]);
    }
    cancel();
  };

  const edit = (team) => {
    setEditing(team.id);
    setForm({ name: team.name, symbol: team.symbol, colors: [...team.colors] });
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = (team) => {
    const n = matchesOf(team.id);
    const question = n
      ? `${team.name} plays in ${n} match${n > 1 ? "es" : ""}. Delete the team and ${n > 1 ? "these matches" : "this match"}?`
      : `Delete ${team.name}?`;
    if (!window.confirm(question)) return;
    setTeams(teams.filter((t) => t.id !== team.id));
    if (n) setGame(game.filter((m) => m.team1.id !== team.id && m.team2.id !== team.id));
    if (editing === team.id) cancel();
  };

  const setColor = (index, value) => {
    const colors = [...form.colors];
    colors[index] = value;
    setForm({ ...form, colors });
  };

  return (
    <div className="admin-page">
      <div className="admin-page__head">
        <h1>Teams</h1>
        <span>{teams.length} on the site</span>
      </div>

      <div className="admin-card">
        <h2 className="admin-card__title">{editing ? "Edit team" : "Add a team"}</h2>
        <form className="admin-form admin-form--with-preview" onSubmit={submit}>
          <label className="admin-field">
            Team name
            <input
              value={form.name}
              maxLength={24}
              placeholder="e.g. Golden Lions"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label className="admin-field">
            Emblem symbol
            <select value={form.symbol} onChange={(e) => setForm({ ...form, symbol: e.target.value })}>
              {SYMBOLS.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </label>
          <div className="admin-preview" aria-live="polite">
            <TeamLogo team={{ ...form, name: form.name || "New team" }} size={96} />
            {form.name || "Preview"}
          </div>
          <div className="admin-colors admin-field--wide">
            <label className="admin-field">
              Dark color
              <input type="color" value={form.colors[0]} onChange={(e) => setColor(0, e.target.value)} />
            </label>
            <label className="admin-field">
              Light color
              <input type="color" value={form.colors[1]} onChange={(e) => setColor(1, e.target.value)} />
            </label>
          </div>
          <div className="admin-actions">
            <button type="submit" className="admin-btn">{editing ? "Save changes" : "Add team"}</button>
            {editing && (
              <button type="button" className="admin-btn admin-btn--ghost" onClick={cancel}>Cancel</button>
            )}
            {error && <span className="admin-error" role="alert">{error}</span>}
          </div>
        </form>
      </div>

      <div className="admin-card">
        <h2 className="admin-card__title">All teams</h2>
        {teams.length === 0 ? (
          <p className="admin-empty">No teams yet — add the first one above.</p>
        ) : (
          <div className="team-grid">
            {teams.map((team) => {
              const n = matchesOf(team.id);
              return (
                <div key={team.id} className={`team-tile${editing === team.id ? " is-editing" : ""}`}>
                  <TeamLogo team={team} size={64} />
                  <b>{team.name}</b>
                  <small>{n} match{n === 1 ? "" : "es"}</small>
                  <div className="admin-tile-actions">
                    <button type="button" className="admin-btn admin-btn--ghost admin-btn--small" onClick={() => edit(team)}>Edit</button>
                    <button type="button" className="admin-btn admin-btn--danger admin-btn--small" onClick={() => remove(team)}>Delete</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamsAdmin;
