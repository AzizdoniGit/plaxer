import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { Context, GAMES } from "../../../context";
import TeamLogo from "../../TeamLogo/TeamLogo";
import "../admin-pages.scss";

const gameLabel = (value) => (GAMES.find((g) => g.value === value) || {}).label || value;

const blank = (teams) => ({
  category: GAMES[0].value,
  title: "",
  day: 1,
  team1: { id: teams[0] ? teams[0].id : "", score: 0 },
  team2: { id: teams[1] ? teams[1].id : "", score: 0 },
});

const toScore = (value) => Math.max(0, Math.min(999, parseInt(value, 10) || 0));

const MatchesAdmin = () => {
  const { game, setGame, teams, teamById } = useContext(Context);
  const [form, setForm] = useState(() => blank(teams));
  const [editing, setEditing] = useState(null); // id of the match being edited
  const [error, setError] = useState("");

  if (teams.length < 2) {
    return (
      <div className="admin-page">
        <div className="admin-page__head"><h1>Matches</h1></div>
        <div className="admin-card">
          <p className="admin-empty">
            A match needs two teams. <Link to="/admin/teams">Add teams first</Link>.
          </p>
        </div>
      </div>
    );
  }

  const setSide = (side, key, value) => setForm({ ...form, [side]: { ...form[side], [key]: value } });

  const cancel = () => {
    setEditing(null);
    setForm(blank(teams));
    setError("");
  };

  const submit = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    const day = parseInt(form.day, 10);
    if (!title) return setError("Enter a match title.");
    if (!teamById(form.team1.id) || !teamById(form.team2.id)) return setError("Choose both teams.");
    if (form.team1.id === form.team2.id) return setError("A team can't play against itself.");
    if (!(day >= 1 && day <= 31)) return setError("Day must be from 1 to 31.");

    const match = {
      category: form.category,
      title,
      day,
      team1: { id: form.team1.id, score: toScore(form.team1.score) },
      team2: { id: form.team2.id, score: toScore(form.team2.score) },
    };

    if (editing) {
      setGame(game.map((m) => (m.id === editing ? { ...m, ...match } : m)));
    } else {
      const id = game.reduce((max, m) => Math.max(max, m.id), 0) + 1;
      setGame([{ id, ...match }, ...game]); // newest first — it shows up at the top of "Latest matches"
    }
    cancel();
  };

  const edit = (m) => {
    setEditing(m.id);
    setForm({ category: m.category, title: m.title, day: m.day, team1: { ...m.team1 }, team2: { ...m.team2 } });
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = (m) => {
    if (!window.confirm(`Delete the match "${m.title}"?`)) return;
    setGame(game.filter((x) => x.id !== m.id));
    if (editing === m.id) cancel();
  };

  const teamOptions = teams.map((t) => (
    <option key={t.id} value={t.id}>{t.name}</option>
  ));

  return (
    <div className="admin-page">
      <div className="admin-page__head">
        <h1>Matches</h1>
        <span>{game.length} on the site</span>
      </div>

      <div className="admin-card">
        <h2 className="admin-card__title">{editing ? "Edit match" : "Add a match"}</h2>
        <form className="admin-form" onSubmit={submit}>
          <label className="admin-field">
            Game
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {GAMES.map((g) => <option key={g.value} value={g.value}>{g.label}</option>)}
            </select>
          </label>
          <label className="admin-field">
            Day of December
            <input type="number" min="1" max="31" value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} />
          </label>
          <label className="admin-field admin-field--wide">
            Title
            <input value={form.title} maxLength={48} placeholder="e.g. Winter Cup — Final" onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </label>
          <label className="admin-field">
            Team 1
            <select value={form.team1.id} onChange={(e) => setSide("team1", "id", e.target.value)}>{teamOptions}</select>
          </label>
          <label className="admin-field">
            Score of team 1
            <input type="number" min="0" max="999" value={form.team1.score} onChange={(e) => setSide("team1", "score", e.target.value)} />
          </label>
          <label className="admin-field">
            Team 2
            <select value={form.team2.id} onChange={(e) => setSide("team2", "id", e.target.value)}>{teamOptions}</select>
          </label>
          <label className="admin-field">
            Score of team 2
            <input type="number" min="0" max="999" value={form.team2.score} onChange={(e) => setSide("team2", "score", e.target.value)} />
          </label>
          <div className="admin-actions">
            <button type="submit" className="admin-btn">{editing ? "Save changes" : "Add match"}</button>
            {editing && <button type="button" className="admin-btn admin-btn--ghost" onClick={cancel}>Cancel</button>}
            {error && <span className="admin-error" role="alert">{error}</span>}
          </div>
        </form>
      </div>

      <div className="admin-card">
        <h2 className="admin-card__title">All matches</h2>
        {game.length === 0 ? (
          <p className="admin-empty">No matches yet — add the first one above.</p>
        ) : (
          <div className="match-rows">
            {game.map((m) => {
              const t1 = teamById(m.team1.id);
              const t2 = teamById(m.team2.id);
              return (
                <div key={m.id} className={`match-row${editing === m.id ? " is-editing" : ""}`}>
                  <span className="game-badge">{gameLabel(m.category)}</span>
                  <div className="match-row__teams">
                    <TeamLogo team={t1} size={30} />
                    {t1 ? t1.name : "TBD"}
                    <span className="score">{m.team1.score} : {m.team2.score}</span>
                    {t2 ? t2.name : "TBD"}
                    <TeamLogo team={t2} size={30} />
                  </div>
                  <span className="match-row__title">{m.title}</span>
                  <span className="match-row__day">Dec {m.day}</span>
                  <div className="match-row__actions">
                    <button type="button" className="admin-btn admin-btn--ghost admin-btn--small" onClick={() => edit(m)}>Edit</button>
                    <button type="button" className="admin-btn admin-btn--danger admin-btn--small" onClick={() => remove(m)}>Delete</button>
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

export default MatchesAdmin;
