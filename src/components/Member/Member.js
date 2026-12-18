import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { Context, GAMES } from '../../context'
import TeamLogo from '../TeamLogo/TeamLogo'
import "./member.scss"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const COLORS = ["#FFA500", "#59B2EF", "#20B2AA", "#9a50fc"];

const PieLabel = ({ x, y, cx, percent }) => (
  <text x={x} y={y} fill="#fff" textAnchor={x > cx ? "start" : "end"} dominantBaseline="central" fontWeight="bold">
    {`${(percent * 100).toFixed(0)}%`}
  </text>
);

// Dashboard: matches by game (pie) + latest matches — both from the real site data
const Member = () => {
  const { game, teamById } = useContext(Context)

  const byGame = GAMES.map((g, i) => ({
    name: g.label,
    value: game.filter((m) => m.category === g.value).length,
    color: COLORS[i % COLORS.length],
  })).filter((d) => d.value > 0)

  const latest = game.slice(0, 5)

  return (
    <div className='container-mem'>
      <div className='parennt-of-member'>
        <div className='members'>
          <h3 className='members-text'>Matches by game</h3>
          {byGame.length === 0 ? (
            <p className='p-gray-of-analitics'>No matches yet.</p>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={290}>
              <PieChart>
                <Pie
                  data={byGame}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={105}
                  fill="#fff"
                  paddingAngle={2}
                  dataKey="value"
                  labelLine={false}
                  label={PieLabel}
                >
                  {byGame.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} stroke="#fff" />
                  ))}
                </Pie>
              </PieChart>
              </ResponsiveContainer>
              <ul className='pie-legend'>
                {byGame.map((d) => (
                  <li key={d.name}><span style={{ background: d.color }} />{d.name} — {d.value}</li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div className='the-parent-of-main-section-third'>
          <h3 className='the-lider-text'>Latest matches <Link className='see-all' to="/admin/matches">manage →</Link></h3>
          <div className='parent-of-the-texts'>
            <h5 className='text-last'>Match</h5>
            <h5 className='text-last'>Game</h5>
            <h5 className='text-last'>Date</h5>
            <h5 className='text-last'>Score</h5>
          </div>
          <div className='member-children__main'>
            {latest.map((m) => {
              const t1 = teamById(m.team1.id)
              const t2 = teamById(m.team2.id)
              return (
                <div key={m.id} className='elem'>
                  <div className='image-and-text'>
                    <TeamLogo team={t1} size={30} />
                    <TeamLogo team={t2} size={30} className='logo-overlap' />
                    <h5 className='elem-title-name'>{t1 ? t1.name : "TBD"} vs {t2 ? t2.name : "TBD"}</h5>
                  </div>
                  <div><h5>{(GAMES.find((g) => g.value === m.category) || {}).label}</h5></div>
                  <div><h5>Dec {m.day}</h5></div>
                  <div>
                    <span className='btn-status score-badge'>{m.team1.score} : {m.team2.score}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Member
