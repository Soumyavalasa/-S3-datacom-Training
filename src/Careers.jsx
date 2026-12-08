import React, { useEffect, useRef } from "react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

.car-page {
  position: relative;
  z-index: 10;
  isolation: isolate;
  min-height: 100vh;
  padding: 150px 2.3vw 70px;
  box-sizing: border-box;
  overflow: hidden;
  font-family: 'Inter Tight', 'Inter', system-ui, sans-serif;
  background:
    radial-gradient(ellipse 70% 60% at 80% 25%, rgba(30, 90, 170, 0.18), transparent 70%),
    radial-gradient(ellipse 60% 50% at 70% 100%, rgba(20, 70, 140, 0.22), transparent 70%),
    linear-gradient(180deg, #071326 0%, #081730 45%, #061022 100%);
}

.car-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.car-content {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1400px;
}

.car-page .car-eyebrow {
  margin: 0 0 44px !important;
  font-family: 'JetBrains Mono', 'Courier New', monospace !important;
  font-size: 16px !important;
  font-weight: 500 !important;
  letter-spacing: 0.28em !important;
  text-transform: uppercase !important;
  color: #8fc0f0 !important;
  opacity: 1 !important;
}

.car-page .car-title {
  margin: 0 0 40px !important;
  font-size: clamp(44px, 6.2vw, 112px) !important;
  line-height: 1 !important;
  font-weight: 500 !important;
  letter-spacing: -0.05em !important;
  opacity: 1 !important;
}
.car-page .car-title .line { display: block; }
.car-page .car-title .white { color: #ffffff !important; }
.car-page .car-title .glow {
  color: #bfe4ff !important;
  text-shadow: 0 0 30px rgba(80, 170, 255, 0.45);
}
@supports ((-webkit-background-clip: text) or (background-clip: text)) {
  .car-page .car-title .glow {
    display: inline-block;
    background: linear-gradient(90deg, #8fd0ff 0%, #c4e6ff 30%, #a8d8ff 60%, #7cc4ff 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    color: transparent !important;
    text-shadow: none;
    filter: drop-shadow(0 0 26px rgba(80, 170, 255, 0.45));
  }
}

.car-page .car-text {
  margin: 0 0 48px !important;
  max-width: 900px;
  font-size: clamp(16px, 1.33vw, 24px) !important;
  line-height: 1.58 !important;
  font-weight: 400 !important;
  color: #b4c3da !important;
  opacity: 1 !important;
}

.car-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.car-btn {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  padding: 18px 28px;
  border-radius: 999px;
  font-family: inherit;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  text-decoration: none;
  transition: background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}
.car-btn span { font-size: 17px; line-height: 1; }

.car-btn.primary {
  background: #ffffff;
  color: #0a1426 !important;
  border: 1px solid #ffffff;
  box-shadow: 0 0 28px rgba(140, 200, 255, 0.25);
}
.car-btn.primary:hover {
  box-shadow: 0 0 34px rgba(140, 200, 255, 0.5);
  transform: translateY(-1px);
}

.car-btn.ghost {
  background: rgba(8, 20, 40, 0.6);
  color: #ffffff !important;
  border: 1px solid rgba(90, 150, 230, 0.5);
}
.car-btn.ghost:hover {
  background: rgba(30, 80, 150, 0.35);
  border-color: #5db4ff;
  box-shadow: 0 0 24px rgba(80, 170, 255, 0.3);
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .car-page { padding: 120px 24px 50px; }
  .car-page .car-eyebrow { font-size: 12px !important; letter-spacing: 0.2em !important; margin-bottom: 28px !important; }
  .car-page .car-title { letter-spacing: -0.04em !important; }
  .car-btn { font-size: 16px; padding: 15px 22px; }
}
`;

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

  return <canvas ref={ref} className="car-canvas" />;
};

const Careers = () => {
  return (
    <>
      <style>{css}</style>
      <div className="car-page">
        <NetworkBg />

        <div className="car-content">
          <h4 className="car-eyebrow">CAREERS AT S3 DATACOM</h4>

          <h1 className="car-title">
            <span className="line white">Don't just start a career.</span>
            <span className="line white">Build what's next.</span>
            <span className="line glow">With us.</span>
          </h1>

          <p className="car-text">
            At S3 Datacom, you won't wait years to work on something real.
            You'll build AI-native platforms that people across eleven
            industries use every day, with a team that invests in your growth
            from day one.
          </p>

          <div className="car-actions">
            <a href="#positions" className="car-btn primary">
              View open positions <span>↓</span>
            </a>
            <a href="#training" className="car-btn ghost">
              Training programme <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Careers;