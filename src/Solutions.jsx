import React, { useEffect, useRef } from "react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

.sol-page {
  position: relative;
  z-index: 10;
  isolation: isolate;
  min-height: 100vh;
  padding: 125px 2.8vw 80px;
  box-sizing: border-box;
  overflow: hidden;
  font-family: 'Inter Tight', 'Inter', system-ui, sans-serif;
  background:
    radial-gradient(ellipse 70% 60% at 75% 20%, rgba(30, 90, 170, 0.18), transparent 70%),
    radial-gradient(ellipse 60% 50% at 80% 100%, rgba(20, 70, 140, 0.20), transparent 70%),
    linear-gradient(180deg, #050b18 0%, #071428 55%, #061022 100%);
}

.sol-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.sol-content {
  position: relative;
  z-index: 2;
  max-width: 1000px;
}

.sol-page .sol-eyebrow {
  margin: 0 0 34px !important;
  font-family: 'JetBrains Mono', 'Courier New', monospace !important;
  font-size: 16px !important;
  font-weight: 400 !important;
  letter-spacing: 0.28em !important;
  text-transform: uppercase !important;
  color: #8fb8e8 !important;
  opacity: 1 !important;
}

.sol-page .sol-title {
  margin: 0 0 40px !important;
  font-size: clamp(48px, 6.25vw, 112px) !important;
  line-height: 1 !important;
  font-weight: 600 !important;
  letter-spacing: -0.045em !important;
  opacity: 1 !important;
}
.sol-page .sol-title .line { display: block; }
.sol-page .sol-title .white { color: #ffffff !important; }
.sol-page .sol-title .glow {
  color: #bfe4ff !important;
  text-shadow: 0 0 30px rgba(80, 170, 255, 0.45);
}
@supports ((-webkit-background-clip: text) or (background-clip: text)) {
  .sol-page .sol-title .glow {
    background: linear-gradient(100deg, #9ad6ff 0%, #c9ebff 45%, #ffffff 70%, #5fb6ff 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    color: transparent !important;
    text-shadow: none;
    filter: drop-shadow(0 0 28px rgba(80, 170, 255, 0.45));
  }
}

.sol-page .sol-text {
  margin: 0 0 46px !important;
  max-width: 900px;
  font-size: clamp(16px, 1.35vw, 24px) !important;
  line-height: 1.6 !important;
  font-weight: 400 !important;
  color: #b4c3da !important;
  opacity: 1 !important;
}

.sol-page .sol-btn {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 18px 26px;
  border-radius: 999px;
  border: 1px solid rgba(90, 150, 230, 0.45);
  background: rgba(8, 20, 40, 0.6);
  color: #ffffff !important;
  font-family: inherit;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}
.sol-page .sol-btn:hover {
  background: rgba(30, 80, 150, 0.35);
  border-color: #5db4ff;
  box-shadow: 0 0 24px rgba(80, 170, 255, 0.3);
}
.sol-page .sol-btn span { font-size: 15px; }

/* ---------- "intelligence inside" section: five boxed cards ---------- */
.sol-features {
  position: relative;
  z-index: 10;
  box-sizing: border-box;
  padding: 90px 2.8vw 110px;
  font-family: 'Inter Tight', 'Inter', system-ui, sans-serif;
  background:
    radial-gradient(ellipse 60% 50% at 20% 0%, rgba(30, 90, 170, 0.16), transparent 70%),
    linear-gradient(180deg, #061022 0%, #050b18 100%);
}

.sol-features .sol-f-head {
  max-width: 1000px;
  margin: 0 0 56px;
}

.sol-features .sol-f-eyebrow {
  margin: 0 0 28px;
  font-family: 'JetBrains Mono', 'Courier New', monospace;
  font-size: 15px;
  font-weight: 400;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #8fb8e8;
}

.sol-features .sol-f-title {
  margin: 0 0 28px;
  font-family: inherit;
  font-size: clamp(32px, 4.2vw, 68px);
  line-height: 1.08;
  font-weight: 600;
  letter-spacing: -0.04em;
  color: #ffffff;
}

.sol-features .sol-f-intro {
  margin: 0;
  max-width: 820px;
  font-size: clamp(16px, 1.2vw, 21px);
  line-height: 1.65;
  color: #b4c3da;
}

.sol-features .sol-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 22px;
}

.sol-features .sol-card {
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  padding: 30px 28px 28px;
  border: 1px solid rgba(90, 150, 230, 0.3);
  border-radius: 20px;
  background: linear-gradient(160deg, rgba(14, 34, 66, 0.72), rgba(7, 17, 34, 0.72));
  box-shadow: inset 0 1px 0 rgba(160, 200, 255, 0.08);
  transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;
}

.sol-features .sol-card:hover {
  border-color: #5db4ff;
  box-shadow: 0 0 30px rgba(80, 170, 255, 0.22), inset 0 1px 0 rgba(160, 200, 255, 0.12);
  transform: translateY(-4px);
}

.sol-features .sol-card .sol-num {
  display: inline-grid;
  place-items: center;
  align-self: flex-start;
  min-width: 44px;
  height: 32px;
  margin: 0 0 26px;
  padding: 0 12px;
  border: 1px solid rgba(90, 150, 230, 0.4);
  border-radius: 999px;
  background: rgba(47, 143, 232, 0.14);
  font-family: 'JetBrains Mono', 'Courier New', monospace;
  font-size: 13px;
  letter-spacing: 0.12em;
  color: #8fd0ff;
}

.sol-features .sol-card h3 {
  margin: 0 0 14px;
  font-family: inherit;
  font-size: clamp(24px, 2vw, 32px);
  font-weight: 600;
  letter-spacing: -0.03em;
  color: #ffffff;
}

.sol-features .sol-card .sol-desc {
  margin: 0 0 22px;
  max-width: none;
  font-size: 16px;
  line-height: 1.6;
  color: #b4c3da;
}

.sol-features .sol-card .sol-result {
  margin: auto 0 0;
  max-width: none;
  padding-top: 18px;
  border-top: 1px solid rgba(90, 150, 230, 0.22);
  font-size: 15px;
  line-height: 1.55;
  color: #8fd0ff;
}

@media (max-width: 768px) {
  .sol-page { padding: 110px 24px 60px; }
  .sol-page .sol-eyebrow { font-size: 12px !important; letter-spacing: 0.2em !important; }
  .sol-page .sol-title { letter-spacing: -0.035em !important; }

  .sol-features { padding: 64px 24px 80px; }
  .sol-features .sol-f-eyebrow { font-size: 12px; letter-spacing: 0.2em; }
  .sol-features .sol-grid { grid-template-columns: 1fr; }
}

@media (prefers-reduced-motion: reduce) {
  .sol-features .sol-card,
  .sol-features .sol-card:hover { transition: none; transform: none; }
}
`;

const abilities = [
  {
    num: "01",
    title: "Predict",
    what: "Reads patterns in demand, behaviour and seasons before they happen.",
    result: "The right thing is ready before they ask.",
  },
  {
    num: "02",
    title: "Personalise",
    what: "Learns each person's needs and preferences over time.",
    result: "Every experience feels made for them.",
  },
  {
    num: "03",
    title: "Automate",
    what: "Runs the routine - scheduling, matching, billing, follow-ups - without manual effort.",
    result: "Things just happen, quickly and correctly.",
  },
  {
    num: "04",
    title: "Optimize",
    what: "Finds the best route, price, stock level or allocation in real time.",
    result: "Less waiting, less waste, fairer value.",
  },
  {
    num: "05",
    title: "Protect",
    what: "Spots fraud, risk and anomalies the moment they appear.",
    result: "Trust in every transaction and every visit.",
  },
];

const NetworkBg = () => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const LINK_DIST = 190;
    let w = 0, h = 0, nodes = [], raf;

    const init = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(30, Math.floor((w * h) / 17000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.2 + 1,
        big: Math.random() < 0.14,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK_DIST) {
            ctx.strokeStyle = `rgba(70, 140, 230, ${(1 - d / LINK_DIST) * 0.28})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.big ? n.r + 1.6 : n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.big ? "#7cc4ff" : "#3f8fe6";
        ctx.shadowColor = "#4aa8ff";
        ctx.shadowBlur = n.big ? 14 : 6;
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      raf = requestAnimationFrame(draw);
    };

    init();
    draw();
    window.addEventListener("resize", init);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", init);
    };
  }, []);

  return <canvas ref={ref} className="sol-canvas" />;
};

const Solutions = () => {
  return (
    <>
      <style>{css}</style>

      <div className="sol-page">
        <NetworkBg />

        <div className="sol-content">
          <h4 className="sol-eyebrow">SOLUTIONS - POWERED BY AI</h4>

          <h1 className="sol-title">
            <span className="line white">We don't add AI</span>
            <span className="line white">to industries.</span>
            <span className="line glow">We rebuild</span>
            <span className="line glow">them around it.</span>
          </h1>

          <p className="sol-text">
            From the farm to the front door, from a family's savings to a city's
            services - S3 Datacom brings intelligence into the everyday systems
            people depend on, so they work faster, fairer and smarter.
          </p>

          <button className="sol-btn">
            Build with us <span>↗</span>
          </button>
        </div>
      </div>

      <section className="sol-features">
        <div className="sol-f-head">
          <h4 className="sol-f-eyebrow">INTELLIGENCE INSIDE EVERY SOLUTION</h4>

          <h2 className="sol-f-title">
            Five things our AI does - in every industry we touch.
          </h2>

          <p className="sol-f-intro">
            Every S3 solution carries the same intelligent core. Whatever the
            sector, it gives each solution five abilities that conventional
            systems simply don't have.
          </p>
        </div>

        <div className="sol-grid">
          {abilities.map((a) => (
            <article className="sol-card" key={a.num}>
              <span className="sol-num">{a.num}</span>
              <h3>{a.title}</h3>
              <p className="sol-desc">{a.what}</p>
              <p className="sol-result">{a.result}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

export default Solutions;