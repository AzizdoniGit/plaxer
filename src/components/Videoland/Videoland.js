import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "./videoland.scss";
import Footer from "../Footer/Footer";

// "Portfolio" page: the site author's real work, in the Plaxer colors.
// Texts come from the author's portfolio site (azizdoni.netlify.app) — nothing invented.
const TELEGRAM = "https://t.me/azizdoni_dev";
const PORTFOLIO = "https://azizdoni.netlify.app/";

const FACTS = [
  { value: "2020", label: "first line of code" },
  { value: "7.0", label: "IELTS Academic, C1 level" },
  { value: "A", label: "Front-end course, IT-Academy" },
];

const TIMELINE = [
  { year: "2020", title: "Lockdown and my first code", text: "While the whole world stayed home, I opened a code editor. I started with frontend and almost immediately dug into backend." },
  { year: "2022", title: "A break", text: "Two years in, I stepped away from programming. That's part of the journey too, so I'm keeping it here." },
  { year: "2024", title: "Back, through backend", text: "I came back — and this time started with backend: server logic, databases, APIs." },
  { year: "2025", title: "IELTS 7.0 (C1)", text: "I work in Uzbek, Russian and English — with local and international clients." },
  { year: "UI/UX", title: "Found my thing", text: "I tried UI/UX design and knew: this is it. I think about the person who will use the product first." },
  { year: "2026", title: "University of Westminster", text: "Completed International Foundation Studies with Merit." },
  { year: "Now", title: "Open for projects", text: "Interface design, websites and Telegram bots for businesses." },
];

const SERVICES = [
  { title: "UI/UX design", text: "Prototypes and design for websites, apps and bots — clear from the very first screen." },
  { title: "Websites", text: "Landing pages and business websites, end to end: design, development and hosting." },
  { title: "Telegram bots", text: "Bookings, lead capture and reminders — so a business never loses a client." },
];

const SKILLS = ["UI/UX design", "Prototypes", "Landing pages", "Business websites", "Telegram bots", "Lead capture", "Reminders", "Hosting & launch"];

const Stack = ({ items }) => (
  <div className="pf-stack">
    {items.map((s) => <span key={s}>{s}</span>)}
  </div>
);

const Browser = ({ src, alt, href }) => {
  const frame = (
    <>
      <div className="pf-browser__bar"><i /><i /><i /></div>
      <img src={src} alt={alt} width="1200" height="750" loading="lazy" />
    </>
  );
  return href ? (
    <a className="pf-browser" href={href} target="_blank" rel="noopener noreferrer">{frame}</a>
  ) : (
    <div className="pf-browser">{frame}</div>
  );
};

const Videoland = () => {
  useEffect(() => {
    AOS.init({ once: true, duration: 900 });
    AOS.refresh();
  }, []);

  return (
    <div className="pf">
      <div className="pf-container">
        {/* intro */}
        <section className="pf-hero">
          <div className="pf-hero__text" data-aos="fade-right">
            <p className="pf-chip"><span className="pf-dot" />UI/UX designer · Developer · Tashkent</p>
            <h1 className="pf-hero__title">
              I design interfaces — and build them into <span className="pf-gradient">working products</span>
            </h1>
            <p className="pf-hero__lead">
              I've been writing code since 2020: first frontend and backend, then I fell in love with UI/UX.
              Now I combine design and development — from the first mockup to a website or Telegram bot that actually works.
            </p>
            <div className="pf-actions">
              <a className="pf-btn" href="#work">See my work</a>
              <a className="pf-btn pf-btn--ghost" href={TELEGRAM} target="_blank" rel="noopener noreferrer">Message me on Telegram</a>
            </div>
          </div>
          <div className="pf-hero__photo" data-aos="zoom-in">
            <img src="/img/portfolio/me.webp" alt="Azizbek Doniyorov" width="700" height="700" />
          </div>
        </section>

        <div className="pf-facts" data-aos="fade-up">
          {FACTS.map((f) => (
            <div className="pf-fact" key={f.label}>
              <b>{f.value}</b>
              <span>{f.label}</span>
            </div>
          ))}
        </div>

        {/* projects */}
        <section id="work" className="pf-section">
          <p className="pf-kicker">Projects</p>
          <h2 className="pf-title">Work</h2>

          <article className="pf-case" data-aos="fade-up">
            <div className="pf-case__body">
              <p className="pf-tag">React website · 2022</p>
              <h3>Plaxer</h3>
              <p className="pf-case__lead">The website you are on right now.</p>
              <p>
                An eSports gaming website: matches with game filters, a blog, a gallery and an admin dashboard with charts.
                Built in React from the design of the Plaxer WordPress theme. In 2022 I built the front-end; the API was written by another developer.
              </p>
              <p>
                Restored in 2026: the API server stopped responding, so the data now lives in the site itself, and the filters and build were fixed.
                The admin panel now works in demo mode: teams with their own emblems and matches you can add and edit.
              </p>
              <Stack items={["React", "React Router", "MUI", "Recharts", "SCSS"]} />
              <Link className="pf-link" to="/">Open the home page →</Link>
            </div>
            <div className="pf-case__media" data-aos="flip-left">
              <Browser src="/img/portfolio/plaxer.webp" alt="Plaxer home page" />
            </div>
          </article>

          <figure className="pf-quote" data-aos="flip-up">
            <span className="pf-quote__mark" aria-hidden="true">“</span>
            <blockquote>No polish: the breaks, the comebacks and the thing that finally became mine.</blockquote>
            <figcaption>
              <img src="/img/portfolio/me.webp" alt="" width="56" height="56" />
              <span>
                <b>Azizbek Doniyorov</b>
                <a href={`${PORTFOLIO}#story`} target="_blank" rel="noopener noreferrer">about my story ↗</a>
              </span>
            </figcaption>
          </figure>

          <article className="pf-case pf-case--reverse" data-aos="zoom-in-down">
            <div className="pf-case__body">
              <p className="pf-tag">Telegram bot · Demo</p>
              <h3>Namuna Academy</h3>
              <p>
                A bot for a learning center: sign-ups for trial lessons and Mock IELTS, leads sent to the admin, reminders for students.
                In Uzbek and Russian.
              </p>
              <Stack items={["Python", "aiogram", "SQLite"]} />
            </div>
            <div className="pf-case__media" data-aos="zoom-in-right">
              <div className="pf-phone" aria-hidden="true">
                <div className="pf-phone__bar">
                  <span className="pf-phone__avatar">N</span>
                  <span><b>Namuna Academy</b><small>bot</small></span>
                </div>
                <div className="pf-phone__chat">
                  <p className="pf-msg">Assalomu alaykum! Sinov darsiga yozilasizmi? 👋</p>
                  <p className="pf-msg pf-msg--me">Ha, IELTS kursiga</p>
                  <p className="pf-msg">Sizga qaysi vaqt qulay?</p>
                  <div className="pf-msg-buttons"><span>🌅 Ertalab</span><span>☀️ Kunduzi</span><span>🌙 Kechqurun</span></div>
                  <p className="pf-msg">✅ Arizangiz qabul qilindi!</p>
                </div>
              </div>
            </div>
          </article>

          <article className="pf-case" data-aos="fade-up">
            <div className="pf-case__body">
              <p className="pf-tag">Website · 2026</p>
              <h3>Personal portfolio</h3>
              <p>
                My own website: the story since 2020, projects, certificates and how I work.
                In Russian, Uzbek and English, with animations on scroll.
              </p>
              <Stack items={["HTML", "CSS", "JavaScript", "AOS"]} />
              <a className="pf-link" href={PORTFOLIO} target="_blank" rel="noopener noreferrer">Open the website ↗</a>
            </div>
            <div className="pf-case__media" data-aos="flip-left">
              <Browser src="/img/portfolio/portfolio.webp" alt="Azizbek Doniyorov's portfolio website" href={PORTFOLIO} />
            </div>
          </article>
        </section>

        {/* story */}
        <section className="pf-section" data-aos="zoom-out">
          <p className="pf-kicker">Story</p>
          <h2 className="pf-title">How it all started</h2>
          <ol className="pf-timeline">
            {TIMELINE.map((t) => (
              <li key={t.year} className={t.year === "Now" ? "is-now" : undefined}>
                <span className="pf-timeline__year">{t.year}</span>
                <b>{t.title}</b>
                <p>{t.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* services */}
        <section className="pf-section" data-aos="zoom-out-down">
          <p className="pf-kicker">Services</p>
          <h2 className="pf-title">How I can help</h2>
          <div className="pf-services">
            {SERVICES.map((s, i) => (
              <div className="pf-service" key={s.title}>
                <span className="pf-service__num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="pf-skills">
            {SKILLS.map((s) => <span key={s}>{s}</span>)}
          </div>
        </section>

        {/* contact */}
        <section className="pf-cta" data-aos="fade-up">
          <h2>Have a project? Let's talk</h2>
          <p>Tell me a bit about your project — I'll get back to you soon.</p>
          <div className="pf-actions pf-actions--center">
            <a className="pf-btn" href={TELEGRAM} target="_blank" rel="noopener noreferrer">Telegram</a>
            <a className="pf-btn pf-btn--ghost" href={PORTFOLIO} target="_blank" rel="noopener noreferrer">Full portfolio ↗</a>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default Videoland;
