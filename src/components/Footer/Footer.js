import React, { useContext } from 'react';
import { Link } from "react-router-dom";
import "./footer.scss"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTelegramPlane } from "@fortawesome/free-brands-svg-icons";
import { Context } from "../../context";
import { TELEGRAM, TELEGRAM_USER, PORTFOLIO, AUTHOR } from "../../contacts";

// The theme's footer had a made-up London address, the theme seller's e-mail and fake
// comments. Now: real contacts, the latest posts of this site and its pages.
const PAGES = [
  { to: "/", label: "Matches" },
  { to: "/blog", label: "Blog" },
  { to: "/gallery", label: "Gallery" },
  { to: "/videoland", label: "Portfolio" },
  { to: "/admin", label: "Admin (demo)" },
];

const Footer = () => {
  const { blog } = useContext(Context)
  const latest = blog.slice(0, 3)

  return (
    <footer className='parent-footer'>
      <div className='container'>
        <div className='grid-parent-footer'>
          <div>
            <Link to="/" aria-label="Plaxer — home page" onClick={() => window.scrollTo({ top: 0 })}>
              <img className="logo" src="/img/logo.png" alt="Plaxer" />
            </Link>
            <p className='subtitle-footer'>
              A gaming and eSports website built with React: matches, blog, gallery and a demo admin panel.
            </p>
          </div>

          <div>
            <h3 className='title-leader-main'>Contacts</h3>
            <p className='addres-footer'>
              Telegram: <a className='footer-link' href={TELEGRAM} target="_blank" rel="noopener noreferrer">@{TELEGRAM_USER}</a>
            </p>
            <p className='addres-footer'>
              Portfolio: <a className='footer-link' href={PORTFOLIO} target="_blank" rel="noopener noreferrer">azizdoni.netlify.app</a>
            </p>
            <p className='addres-footer'>Tashkent, Uzbekistan</p>
            <a className='btn-brends' href={TELEGRAM} target="_blank" rel="noopener noreferrer" aria-label="Telegram">
              <FontAwesomeIcon icon={faTelegramPlane} />
            </a>
          </div>

          <div className='footer-end-main__title'>
            <h3 className='title-leader-main btn-recent'>Recent Posts</h3>
            {latest.map((post) => (
              <div key={post.id} className='footer-post'>
                <Link className='titles-btn-footer' to={`/blog/${post.id}`}>{post.title}</Link>
                <p className='address-footer'>{post.data}</p>
              </div>
            ))}
          </div>

          <div className='footer-end-main__title'>
            <h3 className='title-leader-main btn-recent'>Pages</h3>
            {PAGES.map((p) => (
              <Link key={p.to} className='titles-btn-footer footer-page' to={p.to}>{p.label}</Link>
            ))}
          </div>
        </div>

        <p className='footer-bottom'>
          © 2022–2026 {AUTHOR}. Design based on the Plaxer theme by promo-theme.com.
        </p>
      </div>
    </footer>
  )
};

export default Footer;
