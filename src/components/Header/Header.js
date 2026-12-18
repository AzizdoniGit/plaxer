import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import "./header.scss"
import { Context } from '../../context'

// Dashboard cards: real numbers from the site's data (they used to be fake revenue figures)
const Header = () => {
    const { game, teams, blog } = useContext(Context)
    const games = new Set(game.map((m) => m.category)).size

    const cards = [
        { title: "Matches", value: game.length, note: `across ${games} game${games === 1 ? "" : "s"}`, to: "/admin/matches" },
        { title: "Teams", value: teams.length, note: "each with its own emblem", to: "/admin/teams" },
        { title: "Blog posts", value: blog.length, note: "published on the site", to: "/blog" },
    ]

    return (
        <div className='container-admin'>
            <div className='parent-of-three-section'>
                {cards.map((c) => (
                    <Link key={c.title} to={c.to} className='main-section main-section--link'>
                        <h3 className='titles-header'>{c.title}</h3>
                        <h2 className='analitics'>{c.value}</h2>
                        <p className='p-gray-of-analitics'>{c.note}</p>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default Header
