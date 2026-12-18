import React, { useState, useContext } from "react";
import "./blog.scss";
import Footer from "../Footer/Footer";
import { Link } from "react-router-dom";
import { Context } from "../../context";
import { motion, AnimatePresence } from "framer-motion";

const FILTERS = [
  { label: "All", value: "ALL" },
  { label: "DOTA 2", value: "DOTA" },
  { label: "FORTNITE", value: "FORTNITE" },
  { label: "CS:GO", value: "CSGO" },
  { label: "PUBG", value: "PUBG" },
];

const PAGE = 6;

const Blog = () => {
  const { blog } = useContext(Context);
  const [category, setCategory] = useState("ALL");
  const [visible, setVisible] = useState(PAGE);

  const list = category === "ALL" ? blog : blog.filter((post) => post.category === category);
  const slice = list.slice(0, visible);

  const choose = (value) => {
    setCategory(value);
    setVisible(PAGE);
  };

  return (
    <div>
      <div className="color-bg-parent">
        <div className="container-blog">
          <div className="card-information-side">
            <h1 className="card-information-text">Blog</h1>
          </div>
        </div>
      </div>
      <div className="container-blog">
        <div className="second-parent-of-match-component">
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
      </div>
      <div className="container-map">
        <div className="parent-div-content-blog">
          <motion.div className="grid-of-blog-section">
            <AnimatePresence>
              {slice.map((el) => (
                <motion.div
                  key={el.id}
                  layout
                  animate={{ opacity: 1 }}
                  initial={{ opacity: 0 }}
                  exit={{ opacity: 0 }}
                  className="parent-map-blog"
                >
                  <Link to={`/blog/${el.id}`}>
                    <img className="img-blog" src={el.img} alt={el.title} />
                  </Link>
                  <h3 className="data-blog">{el.data}</h3>
                  <h1 className="title-of-blog">
                    <Link className="a-blog" to={`/blog/${el.id}`}>{el.title}</Link>
                  </h1>
                  <Link to={`/blog/${el.id}`} className="btn-link-blog">
                    <span className="btn-about-title slide_diagonal">Read More</span>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
        {visible < list.length && (
          <div className="parent-load-more-btn">
            <button onClick={() => setVisible(visible + PAGE)} className="btn-load-more-blog">
              Load More
            </button>
          </div>
        )}
      </div>
      <div className="footer-blog">
        <Footer />
      </div>
    </div>
  );
};

export default Blog;
