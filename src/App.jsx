import { useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./Home";
import What from "./What";
import How from "./how";
import Solutions from "./Solutions";
import Insights from "./Insights";
import Careers from "./Careers";

const css = `
@import url("https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;700;800&family=JetBrains+Mono:wght@400;700&display=swap");

:root {
  --bg: #050d1f;
  --blue: #2f8cff;
  --text: #e8f1ff;
}

* { box-sizing: border-box; }

/* ---------- RESET (overrides Vite defaults) ---------- */
html, body {
  width: 100%;
  margin: 0;
  padding: 0;
  display: block;
}

#root {
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 0;
  text-align: left;
}

body {
  min-height: 100vh;
  font-family: "Outfit", sans-serif;
  color: var(--text);
  background-color: var(--bg);
  background-image:
    url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><g font-family='monospace' font-size='20' fill='%232f6fb5' fill-opacity='0.35'><text x='5' y='25'>1 0 1 1 0 1 0 0 1 0</text><text x='5' y='85'>0 1 0 0 1 1 0 1 0 1</text><text x='5' y='145'>1 1 0 1 0 0 1 0 1 1</text><text x='5' y='205'>0 0 1 0 1 1 0 1 0 0</text><text x='5' y='265'>1 0 0 1 1 0 1 0 1 0</text></g></svg>"),
    radial-gradient(ellipse at 50% 30%, #0f2d5c 0%, #050d1f 70%);
  animation: rain 30s linear infinite;
}

@keyframes rain {
  from { background-position: 0 0, 0 0; }
  to   { background-position: 0 300px, 0 0; }
}

/* ---------- NAVBAR ---------- */
.navbar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-rows: auto auto;
  align-items: center;
  column-gap: 16px;
  padding: 14px 32px;
  background: rgba(5, 13, 31, 0.6);
  backdrop-filter: blur(10px);
}

.navbar h1 {
  grid-column: 1;
  grid-row: 1;
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: #fff;
}

.navbar h3 {
  grid-column: 1;
  grid-row: 2;
  margin: 2px 0 0;
  font-family: "JetBrains Mono", monospace;
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 3px;
  color: var(--blue);
}

.navbar a {
  grid-row: 1 / span 2;
  display: inline-block;
  margin-right: 0 !important;
  padding: 10px 20px;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 500;
  color: var(--text);
  text-decoration: none;
  transition: background 0.25s, color 0.25s, box-shadow 0.25s;
}

.navbar a:hover {
  background: rgba(47, 140, 255, 0.2);
  color: #fff;
  box-shadow: 0 0 0 1px rgba(47, 140, 255, 0.6);
}

.navbar a:nth-of-type(1) {
  background: rgba(47, 140, 255, 0.18);
  box-shadow: 0 0 0 1px rgba(47, 140, 255, 0.6);
}

.navbar a:last-of-type {
  background: #fff;
  color: #0a1a35;
  font-weight: 600;
  box-shadow: 0 0 20px rgba(159, 210, 255, 0.4);
}

hr {
  border: 0;
  height: 1px;
  margin: 0;
  background: linear-gradient(90deg, transparent, rgba(47, 140, 255, 0.5), transparent);
}

/* ---------- HERO (className="hero" in Home.jsx) ---------- */
.hero {
  width: 100%;
  min-height: calc(100vh - 80px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px 20px;
}

.hero h1 {
  margin: 0;
  padding: 0.08em 0.15em;
  display: inline-block;
  max-width: 100%;
  font-size: clamp(30px, 6.2vw, 96px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: 3px;
  white-space: nowrap;
  background: linear-gradient(90deg, #ffffff 0%, #ffffff 35%, #8ccaff 60%, #e6f2ff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  filter: drop-shadow(0 0 24px rgba(80, 160, 255, 0.55));
}

.hero h3 {
  margin: 24px 0;
  font-size: clamp(14px, 2vw, 26px);
  font-weight: 500;
  letter-spacing: 10px;
  color: var(--blue);
}

.hero p {
  max-width: 720px;
  font-size: 20px;
  line-height: 1.7;
  color: #cfe0f7;
}

.hero button,
.hero .btn {
  margin-top: 28px;
  padding: 16px 32px;
  border: 0;
  border-radius: 999px;
  background: #fff;
  color: #0a1a35;
  font-family: inherit;
  font-size: 17px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 0 30px rgba(159, 210, 255, 0.35);
  transition: transform 0.2s, box-shadow 0.2s;
}

.hero button:hover,
.hero .btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 40px rgba(159, 210, 255, 0.6);
}

/* ---------- FOOTER ---------- */
.footer {
  position: relative;
  z-index: 20;
  overflow: hidden;
  padding: 70px 33px 34px;
  background: #050b18;
  border-top: 1px solid rgba(80, 140, 220, 0.14);
  font-family: "Outfit", sans-serif;
}

/* faint glowing dots */
.footer::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    radial-gradient(circle, rgba(63, 143, 230, 0.35) 0 2px, transparent 3px),
    radial-gradient(circle, rgba(63, 143, 230, 0.25) 0 4px, transparent 6px);
  background-size: 410px 260px, 640px 340px;
  background-position: 80px 60px, 300px 180px;
  opacity: 0.5;
}

.footer-inner {
  position: relative;
  z-index: 1;
  max-width: 1717px;
  margin: 0 auto;
}

.footer-top {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  column-gap: 60px;
  row-gap: 50px;
}

/* brand column */
.footer-brand { max-width: 420px; }

.footer-logo-row {
  display: flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
}

.footer-logo {
  width: 82px;
  height: 52px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 10px;
  border: 1px solid rgba(80, 150, 230, 0.5);
  background: linear-gradient(135deg, #0b1d3a, #07142a);
  box-shadow: 0 0 18px rgba(60, 140, 240, 0.25);
  font-size: 30px;
  font-weight: 800;
  font-style: italic;
  color: #4aa8ff;
}

.footer-brand-name {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 1.2px;
  color: #fff;
}

.footer-brand-tag {
  margin: 6px 0 0;
  font-family: "JetBrains Mono", monospace;
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 0.25em;
  color: #3f93ee;
  white-space: nowrap;
}

.footer-desc {
  margin: 22px 0 22px;
  max-width: 390px;
  font-size: 14px;
  line-height: 1.6;
  color: #b4c3da;
}

.footer-cta {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 18px 28px;
  border-radius: 999px;
  background: #f4f9ff;
  color: #0a1426;
  font-size: 18px;
  font-weight: 500;
  text-decoration: none;
  box-shadow: 0 0 34px rgba(140, 200, 255, 0.3);
  transition: transform 0.2s, box-shadow 0.2s;
}
.footer-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 44px rgba(140, 200, 255, 0.55);
}
.footer-cta span { font-size: 15px; }

.footer-reach { margin-top: 62px; }

.footer-heading {
  margin: 0 0 30px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #1fb6e8;
}

.footer-reach .footer-heading { margin-bottom: 26px; }

.footer-reach p {
  margin: 0;
  font-size: 16px;
  color: #c3d0e4;
}

/* link columns */
.footer-links {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer-links a {
  font-size: 16px;
  color: #b9c7dc;
  text-decoration: none;
  transition: color 0.2s;
}
.footer-links a:hover { color: #fff; }

/* bottom bar */
.footer-bottom {
  margin-top: 62px;
  padding-top: 32px;
  border-top: 1px solid rgba(80, 140, 220, 0.14);
}

.footer-copy {
  margin: 0 0 22px;
  font-size: 13px;
  color: #8fa3bf;
}

.footer-legal {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.footer-legal a {
  font-size: 13px;
  color: #8fa3bf;
  text-decoration: none;
  transition: color 0.2s;
}
.footer-legal a:hover { color: #fff; }
.footer-legal a.underline { text-decoration: underline; }

@media (max-width: 1000px) {
  .footer-top { grid-template-columns: 1fr 1fr 1fr; }
  .footer-brand { grid-column: 1 / -1; }
}

@media (max-width: 640px) {
  .footer { padding: 50px 20px 28px; }
  .footer-top { grid-template-columns: 1fr 1fr; column-gap: 24px; }
  .footer-brand-tag { white-space: normal; }
  .footer-reach { margin-top: 40px; }
}

/* ---------- SMALL SCREENS ---------- */
@media (max-width: 600px) {
  .hero h1 {
    white-space: normal;
    letter-spacing: 1px;
  }
}
`;

/* scroll to top whenever the route changes */
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <div className="footer-top">
        {/* brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo-row">
            <div className="footer-logo">S3</div>
            <div>
              <p className="footer-brand-name">S3 DATACOM SOLUTIONS</p>
              <p className="footer-brand-tag">CONNECT · INTEGRATE · TRANSFORM</p>
            </div>
          </Link>

          <p className="footer-desc">
            AI-driven applications that simplify everyday life and help local
            businesses thrive. Built in Hyderabad, India.
          </p>

          <a href="mailto:hello@s3datacom.com" className="footer-cta">
            Talk to us <span>↗</span>
          </a>

          <div className="footer-reach">
            <p className="footer-heading">REACH US</p>
            <p>Hyderabad, India</p>
          </div>
        </div>

        {/* company */}
        <div>
          <p className="footer-heading">COMPANY</p>
          <ul className="footer-links">
            <li><Link to="/">About us</Link></li>
            <li><Link to="/solutions">Solutions</Link></li>
            <li><Link to="/insights">Insights</Link></li>
            <li><a href="mailto:hello@s3datacom.com">Contact</a></li>
          </ul>
        </div>

        {/* build */}
        <div>
          <p className="footer-heading">BUILD</p>
          <ul className="footer-links">
            <li><Link to="/what">What we build</Link></li>
            <li><Link to="/how">How we build</Link></li>
            <li><Link to="/what">Technologies</Link></li>
          </ul>
        </div>

        {/* careers */}
        <div>
          <p className="footer-heading">CAREERS</p>
          <ul className="footer-links">
            <li><Link to="/careers">Open positions</Link></li>
            <li><Link to="/careers">Training programme</Link></li>
            <li><Link to="/careers">Apply as trainee</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">
          © 2026 S3 Datacom Solutions. All rights reserved.
        </p>
        <div className="footer-legal">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Use</a>
          <a href="#cookies">Cookie Policy</a>
          <a href="#disclaimer">Disclaimer</a>
          <a href="#cookie-settings" className="underline">Cookie settings</a>
        </div>
      </div>
    </div>
  </footer>
);

const App = () => {
  return (
    <>
      <style>{css}</style>
      <ScrollToTop />
      <div className="navbar">
        <h1>S3 DATACOM SOLUTIONS</h1>
        <h3>CONNECT . INTEGRATE . TRANSFORM</h3>
        <Link to="/" style={{ marginRight: 50 }}>Home</Link>
        <Link to="/what" style={{ marginRight: 50 }}>What we build</Link>
        <Link to="/how" style={{ marginRight: 50 }}>How we build</Link>
        <Link to="/solutions" style={{ marginRight: 50 }}>Solutions</Link>
        <Link to="/insights" style={{ marginRight: 50 }}>Insights</Link>
        <Link to="/careers" style={{ marginRight: 50 }}>Careers</Link>
      </div>
      <hr />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/what" element={<What />} />
        <Route path="/how/*" element={<How />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/careers" element={<Careers />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;