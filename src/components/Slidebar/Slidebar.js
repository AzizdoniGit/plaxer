import React, { useContext } from 'react'
import { NavLink, useNavigate } from "react-router-dom"
import "./slidebar.scss"
import { Context } from "../../context"
import { signOut } from "../../auth"

const Item = ({ to, icon, children, end }) => (
  <li className='li-nav'>
    <NavLink to={to} end={end} className={({ isActive }) => (isActive ? "is-active" : undefined)}>
      <img className='png-images-nav' src={icon} alt='' />{children}
    </NavLink>
  </li>
)

const Slidebar = () => {
  const { resetDemo } = useContext(Context)
  const navigate = useNavigate()

  const logout = () => {
    signOut()
    navigate("/login")
  }

  const reset = () => {
    if (window.confirm("Return the demo teams and matches to how they were at the start?")) resetDemo()
  }

  return (
    <div className='body-nav'>
      <nav className='navbar' aria-label="Admin">
        <ul className='ul'>
          <h7 className="h7-title-nav">Dashboard</h7>
          <Item to="/admin" end icon="/img/analytic.png">Overview</Item>

          <h7 className="h7-title-nav">Content</h7>
          <Item to="/admin/matches" icon="/img/gamepad.png">Matches</Item>
          <Item to="/admin/teams" icon="/img/team.png">Teams</Item>
          <Item to="/blog" icon="/img/message.png">Blog</Item>

          <h7 className="h7-title-nav">Site</h7>
          <Item to="/" end icon="/img/home.png">View site</Item>
          <li className='li-nav'>
            <button type="button" className="nav-action" onClick={logout}>
              <img className='png-images-nav' src="/img/user.png" alt="" />Log out
            </button>
          </li>

          <p className="demo-note">
            Demo mode: no server, so changes are saved only in this browser.
          </p>
          <button type="button" className="demo-reset" onClick={reset}>Reset demo data</button>
        </ul>
      </nav>
    </div>
  )
}

export default Slidebar
