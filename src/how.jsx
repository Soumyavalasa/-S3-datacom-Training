import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const css = `
.how {
  position: relative;
  width: 100%;
  min-height: calc(100vh - 80px);
  overflow: hidden;
  background:
    radial-gradient(ellipse at 70% 0%, #0d2a55 0%, transparent 55%),
    linear-gradient(180deg, #061327 0%, #040b18 100%);
}

.how .net {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  pointer-events: none;
}

.how .content {
  position: relative;
  z-index: 1;
  padding: 28px 50px 64px;
}

/* ---------- header ---------- */
.how .top {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 60px;
}

.how .top h1 {
  margin: 0;
  max-width: 800px;
  font-size: clamp(38px, 4vw, 72px);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -2px;
  color: #fff;
}

.how .top p {
  max-width: 700px;
  margin: 0;
  font-size: 21px;
  line-height: 1.65;
  color: #a9bdd8;
}

/* ---------- stage area ---------- */
.how .stage {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 60px;
  margin-top: 10px;
}

/* dial */
.how .dial-wrap {
  position: relative;
  width: 100%;
  max-width: 660px;
}

.how .dial-num {
  position: absolute;
  top: 6px;
  left: 78px;
  z-index: 2;
  font-size: 46px;
  font-weight: 500;
  line-height: 1;
  color: #fff;
}

.how .dial {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.how .ring {
  fill: none;
  stroke: rgba(120, 170, 230, 0.25);
  stroke-width: 1.2;
}

.how .ring-active {
  fill: none;
  stroke: #3b9dff;
  stroke-width: 3.5;
  filter: drop-shadow(0 0 7px rgba(59, 157, 255, 0.8));
}

.how .ticks {
  transform-origin: 350px 350px;
  transition: transform 0.9s cubic-bezier(0.6, 0, 0.2, 1);
}

.how .tick {
  stroke: rgba(140, 185, 240, 0.4);
  stroke-width: 1.5;
}

.how .tick.major {
  stroke: rgba(170, 210, 255, 0.7);
}

.how .link {
  stroke: rgba(120, 185, 255, 0.16);
  stroke-width: 1;
}

.how .node {
  fill: #4aa3ff;
  filter: drop-shadow(0 0 4px rgba(74, 163, 255, 0.9));
}

.how .lbl {
  font-family: "JetBrains Mono", monospace;
  font-size: 15px;
  letter-spacing: 2px;
  fill: #6f8fb8;
  transition: fill 0.4s;
}

.how .lbl.on { fill: #d8ebff; }

.how .pointer {
  stroke: #5fb0ff;
  stroke-width: 2;
}

.how .knob {
  fill: #fff;
  filter: drop-shadow(0 0 8px rgba(130, 200, 255, 0.95));
}

/* ---------- tabs ---------- */
.how .tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.how .tabs a {
  padding: 11px 17px;
  border: 1px solid rgba(110, 165, 235, 0.4);
  border-radius: 999px;
  background: rgba(20, 50, 100, 0.25);
  font-family: "JetBrains Mono", monospace;
  font-size: 15px;
  letter-spacing: 2px;
  color: #cfe2ff;
  text-decoration: none;
  transition: background 0.3s, color 0.3s, box-shadow 0.3s, border-color 0.3s;
}

.how .tabs a:hover {
  border-color: rgba(150, 205, 255, 0.8);
  color: #fff;
}

.how .tabs a.on {
  border-color: transparent;
  background: #8fd2ff;
  color: #05172f;
  font-weight: 700;
  box-shadow: 0 0 24px rgba(120, 200, 255, 0.4);
}

/* ---------- card ---------- */
.how .card {
  margin-top: 18px;
  padding: 36px 38px 34px;
  border: 1px solid rgba(90, 150, 230, 0.3);
  border-radius: 24px;
  background:
    radial-gradient(ellipse at 20% 0%, rgba(40, 100, 190, 0.28) 0%, transparent 60%),
    linear-gradient(180deg, rgba(14, 38, 76, 0.75) 0%, rgba(7, 20, 42, 0.85) 100%);
  backdrop-filter: blur(6px);
}

.how .card .eyebrow {
  margin: 0 0 18px;
  font-family: "JetBrains Mono", monospace;
  font-size: 15px;
  letter-spacing: 3px;
  color: #bcd6f7;
}

.how .card h2 {
  margin: 0 0 18px;
  font-size: 38px;
  font-weight: 600;
  letter-spacing: -0.5px;
  color: #fff;
}

.how .card .text {
  margin: 0 0 26px;
  font-size: 20px;
  line-height: 1.7;
  color: #a9bdd8;
}

.how .card .output {
  margin: 0;
  padding-top: 20px;
  border-top: 1px solid rgba(110, 165, 235, 0.25);
  font-size: 17px;
  color: #8fa6c6;
}

/* ---------- responsive ---------- */
@media (max-width: 1000px) {
  .how .top,
  .how .stage {
    grid-template-columns: 1fr;
    gap: 28px;
  }
  .how .dial-wrap { margin: 0 auto; }
  .how .dial-num { left: 40px; }
}

@media (max-width: 700px) {
  .how .content { padding: 24px 20px 48px; }
  .how .top p { font-size: 18px; }
  .how .card { padding: 26px 22px; }
  .how .card h2 { font-size: 30px; }
  .how .card .text { font-size: 18px; }
  .how .tabs a { padding: 9px 13px; font-size: 13px; letter-spacing: 1px; }
}
`;

/* Replace the text of any stage with your own wording */
const stages = [
  {
    slug: "",
    name: "Listen",
    text: "We start with people, not technology. We sit with citizens and local vendors to understand the everyday friction worth removing.",
    output: "A clearly defined problem",
  },
  {
    slug: "imagine",
    name: "Imagine",
    text: "We explore how AI can remove that friction, sketching and testing concepts until one earns its place.",
    output: "A validated product concept",
  },
  {
    slug: "build",
    name: "Build",
    text: "We build the product AI-first and mobile-first, with security and scale designed in from the first line of code.",
    output: "A working product",
  },
  {
    slug: "prove",
    name: "Prove",
    text: "We pilot with real users and real vendors, and measure whether everyday life actually got simpler.",
    output: "Evidence from a live pilot",
  },
  {
    slug: "launch",
    name: "Launch",
    text: "We take the product to market in the open, onboarding vendors and citizens with the support they need.",
    output: "A live product in the market",
  },
  {
    slug: "evolve",
    name: "Evolve",
    text: "We keep listening. Usage, feedback and signals from the product guide every improvement, and the dial turns again.",
    output: "A product that keeps improving",
  },
];

/* ---------- animated network background ---------- */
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

/* ---------- dial ---------- */
const CX = 350;
const CY = 350;

const pos = (deg, r) => {
  const a = (deg * Math.PI) / 180;
  return [CX + r * Math.sin(a), CY - r * Math.cos(a)];
};

const tickAngles = Array.from({ length: 120 }, (_, i) => i * 3);

const nodes = [
  [350, 70, 5.5],
  [418, 100, 5],
  [200, 112, 4],
  [610, 250, 4],
  [495, 243, 4.5],
  [268, 252, 3],
  [380, 330, 3],
  [352, 540, 3.5],
  [540, 400, 4],
  [160, 430, 3.5],
  [322, 468, 3.5],
  [600, 470, 4],
];

const Dial = ({ idx, rot }) => (
  <svg viewBox="0 0 700 700" className="dial" aria-hidden="true">
    <defs>
      <radialGradient id="dialGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#1b4f95" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#1b4f95" stopOpacity="0" />
      </radialGradient>
    </defs>

    <circle cx={CX} cy={CY} r="285" fill="url(#dialGlow)" />

    {nodes.map((n, i) => {
      const a = nodes[(i + 1) % nodes.length];
      const b = nodes[(i + 4) % nodes.length];
      return (
        <g key={"l" + i}>
          <line className="link" x1={n[0]} y1={n[1]} x2={a[0]} y2={a[1]} />
          <line className="link" x1={n[0]} y1={n[1]} x2={b[0]} y2={b[1]} />
        </g>
      );
    })}

    {[52, 95, 180, 223].map((r) => (
      <circle key={r} className="ring" cx={CX} cy={CY} r={r} />
    ))}
    <circle className="ring-active" cx={CX} cy={CY} r="138" />

    <g className="ticks" style={{ transform: `rotate(${rot}deg)` }}>
      {tickAngles.map((deg) => {
        const major = deg % 15 === 0;
        const [x1, y1] = pos(deg, 270);
        const [x2, y2] = pos(deg, major ? 291 : 282);
        return (
          <line
            key={deg}
            className={major ? "tick major" : "tick"}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
          />
        );
      })}
    </g>

    {nodes.map((n, i) => (
      <circle key={"n" + i} className="node" cx={n[0]} cy={n[1]} r={n[2]} />
    ))}

    {stages.map((_, i) => {
      const [x, y] = pos(i * 60, 312);
      return (
        <text
          key={i}
          x={x}
          y={y}
          textAnchor="middle"
          dominantBaseline="middle"
          className={i === idx ? "lbl on" : "lbl"}
        >
          {String(i + 1).padStart(2, "0")}
        </text>
      );
    })}

    <line className="pointer" x1={CX} y1={CY + 205} x2={CX} y2={CY + 255} />
    <circle className="knob" cx={CX} cy={CY + 262} r="9" />
  </svg>
);

/* ---------- page ---------- */
const How = () => {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/how\/?/, "").replace(/\/$/, "");
  let idx = stages.findIndex((s) => s.slug === slug);
  if (idx < 0) idx = 0;

  const [rot, setRot] = useState(() => -idx * 60);
  const prev = useRef(idx);

  useEffect(() => {
    let d = idx - prev.current;
    if (d > 3) d -= 6;
    if (d < -3) d += 6;
    setRot((r) => r - d * 60);
    prev.current = idx;
  }, [idx]);

  const s = stages[idx];
  const num = String(idx + 1).padStart(2, "0");

  return (
    <>
      <style>{css}</style>
      <section className="how">
        <Network />
        <div className="content">
          <div className="top">
            <h1>From a real problem to a product people use.</h1>
            <p>
              Every S3 product follows the same path. The dial turns one notch
              at a time, and nothing moves forward until the people it’s built
              for say it works.
            </p>
          </div>

          <div className="stage">
            <div className="dial-wrap">
              <span className="dial-num">{num}</span>
              <Dial idx={idx} rot={rot} />
            </div>

            <div className="panel">
              <nav className="tabs">
                {stages.map((st, i) => (
                  <Link
                    key={st.name}
                    to={st.slug ? `/how/${st.slug}` : "/how"}
                    className={i === idx ? "on" : ""}
                  >
                    {String(i + 1).padStart(2, "0")} {st.name}
                  </Link>
                ))}
              </nav>

              <div className="card">
                <p className="eyebrow">STAGE {num} / 06</p>
                <h2>{s.name}</h2>
                <p className="text">{s.text}</p>
                <p className="output">Output: {s.output}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default How;