import { useEffect, useRef } from "react";

const css = `
.what {
  position: relative;
  width: 100%;
  min-height: calc(100vh - 80px);
  overflow: hidden;
  background:
    radial-gradient(ellipse at 70% 0%, #0d2a55 0%, transparent 55%),
    linear-gradient(180deg, #061327 0%, #040b18 100%);
  animation: none;
}

.what .net {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  pointer-events: none;
}

.what .content {
  position: relative;
  z-index: 1;
  padding: 28px 42px 64px;
}

/* ---------- eyebrow ---------- */
.what .eyebrow {
  margin: 0;
  font-family: "JetBrains Mono", monospace;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 4px;
  color: #a9cdf5;
}

/* ---------- intro ---------- */
.what .intro {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  align-items: center;
  gap: 60px;
  margin: 40px 0 56px;
}

.what .intro h1 {
  margin: 0;
  max-width: 640px;
  font-size: clamp(40px, 5vw, 72px);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -2px;
  color: #fff;
}

.what .intro p {
  max-width: 700px;
  margin: 40px 0 0;
  font-size: 21px;
  line-height: 1.65;
  color: #a9bdd8;
}

/* ---------- cards ---------- */
.what .cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.what .card {
  display: flex;
  flex-direction: column;
  padding: 34px 34px 36px;
  border: 1px solid rgba(90, 150, 230, 0.3);
  border-radius: 24px;
  background:
    radial-gradient(ellipse at 20% 0%, rgba(40, 100, 190, 0.28) 0%, transparent 60%),
    linear-gradient(180deg, rgba(14, 38, 76, 0.75) 0%, rgba(7, 20, 42, 0.85) 100%);
  backdrop-filter: blur(6px);
  transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
}

.what .card:hover {
  transform: translateY(-5px);
  border-color: rgba(120, 180, 255, 0.65);
  box-shadow: 0 12px 40px rgba(30, 100, 220, 0.25);
}

.what .card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 26px;
}

.what .count {
  font-family: "JetBrains Mono", monospace;
  font-size: 15px;
  letter-spacing: 3px;
  color: #bcd6f7;
}

/* binary circle icon */
.what .bits {
  width: 112px;
  height: 98px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  border: 1.5px solid rgba(130, 180, 240, 0.5);
  border-radius: 50%;
  background: rgba(10, 30, 62, 0.6);
  font-family: "JetBrains Mono", monospace;
  font-size: 18px;
}

.what .bits .row {
  display: flex;
  gap: 16px;
  justify-content: center;
  color: #fff;
  font-weight: 700;
}

.what .bits .row.dim {
  color: rgba(150, 185, 230, 0.4);
  font-weight: 400;
}

.what .bits i {
  width: 14px;
  font-style: normal;
  text-align: center;
}

.what .card h4 {
  margin: 0 0 14px;
  font-size: 27px;
  font-weight: 600;
  letter-spacing: -0.3px;
  color: #fff;
}

.what .card p {
  margin: 0 0 26px;
  font-size: 18px;
  line-height: 1.6;
  color: #a9bdd8;
}

/* tags */
.what .tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: auto;
}

.what .tags span {
  padding: 6px 13px;
  border: 1px solid rgba(90, 150, 230, 0.45);
  border-radius: 999px;
  background: rgba(20, 55, 110, 0.35);
  font-family: "JetBrains Mono", monospace;
  font-size: 14px;
  color: #cfe2ff;
}

/* ---------- responsive ---------- */
@media (max-width: 1100px) {
  .what .cards { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 900px) {
  .what .intro { grid-template-columns: 1fr; gap: 0; }
  .what .intro p { margin-top: 24px; }
}

@media (max-width: 700px) {
  .what .content { padding: 24px 20px 48px; }
  .what .cards { grid-template-columns: 1fr; }
  .what .eyebrow { font-size: 12px; letter-spacing: 2px; }
}
`;

const cards = [
  {
    title: "Everyday life, simplified",
    text: "AI-native applications that take the friction out of what people do every day: finding, comparing, deciding and getting things done in fewer steps.",
    tags: ["Intent-aware search", "Personalised", "Mobile-first"],
    bits: "0 0 1",
  },
  {
    title: "Vendors, empowered",
    text: "A digital front door for independent businesses, with intelligent tools that give a neighbourhood shop the reach, insight and automation large enterprises take for granted.",
    tags: ["Digital storefronts", "AI assistants", "Demand insight"],
    bits: "0 1 0",
  },
  {
    title: "Communities, connected",
    text: "Platforms that close the gap between citizens, consumers and the local businesses around them, built on verified identities and earned trust.",
    tags: ["Trusted networks", "Verified participants", "Local discovery"],
    bits: "0 1 1",
  },
  {
    title: "Commerce, reimagined",
    text: "Marketplaces for high-trust sectors, where the right match between a buyer and a seller, or a person and an opportunity, changes everything.",
    tags: ["Intelligent matching", "Secure transactions", "Verified listings"],
    bits: "1 0 0",
  },
  {
    title: "AI in every layer",
    text: "Every product is designed AI-first: understanding what people mean, recommending what fits, automating the routine and flagging what looks wrong.",
    tags: ["Recommendation", "Natural language", "Fraud-aware"],
    bits: "1 0 1",
  },
  {
    title: "Built for India’s scale",
    text: "Engineered in Hyderabad for a country of many cities, languages and devices, with security and scale designed in from the first line of code.",
    tags: ["Cloud-native", "Secure by design", "Built to scale"],
    bits: "1 1 0",
  },
];

/* animated network of dots and lines */
const Network = () => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;
    let w = 0;
    let h = 0;
    let raf;
    let pts = [];

    const init = () => {
      const dpr = window.devicePixelRatio || 1;
      w = parent.offsetWidth;
      h = parent.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(30, Math.floor((w * h) / 22000));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2 + 1,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 150) {
            ctx.strokeStyle = `rgba(120,180,255,${(1 - d / 150) * 0.3})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }
      for (const p of pts) {
        ctx.fillStyle = "rgba(80,160,255,0.9)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    init();
    draw();
    const ro = new ResizeObserver(init);
    ro.observe(parent);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="net" />;
};

const Bits = ({ mid }) => (
  <div className="bits">
    <div className="row dim">
      {"0 1 1".split(" ").map((d, i) => <i key={i}>{d}</i>)}
    </div>
    <div className="row">
      {mid.split(" ").map((d, i) => <i key={i}>{d}</i>)}
    </div>
    <div className="row dim">
      {"1 0 1".split(" ").map((d, i) => <i key={i}>{d}</i>)}
    </div>
  </div>
);

const What = () => {
  return (
    <>
      <style>{css}</style>
      <section className="what">
        <Network />
        <div className="content">
          <h4 className="eyebrow">WHAT WE BUILD · SIX COMMITMENTS</h4>

          <div className="intro">
            <h1>Technology that brings people and business closer.</h1>
            <p>
              S3 Datacom Solutions builds its own AI-driven applications that
              simplify everyday life for citizens and give independent
              businesses the digital strength once reserved for large
              enterprises. Each product narrows the gap between communities,
              consumers and the establishments that serve them.
            </p>
          </div>

          <div className="cards">
            {cards.map((c, i) => (
              <div className="card" key={c.title}>
                <div className="card-top">
                  <Bits mid={c.bits} />
                  <span className="count">
                    {String(i + 1).padStart(2, "0")} / 06
                  </span>
                </div>
                <h4>{c.title}</h4>
                <p>{c.text}</p>
                <div className="tags">
                  {c.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default What;