import React, { useEffect, useRef } from "react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

.ins-page {
  position: relative;
  z-index: 10;
  isolation: isolate;
  min-height: 100vh;
  padding: 98px 2.8vw 0;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  overflow: hidden;
  font-family: 'Inter Tight', 'Inter', system-ui, sans-serif;
  background:
    radial-gradient(ellipse 70% 60% at 75% 25%, rgba(30, 90, 170, 0.18), transparent 70%),
    radial-gradient(ellipse 60% 50% at 80% 100%, rgba(20, 70, 140, 0.20), transparent 70%),
    linear-gradient(180deg, #050b18 0%, #071428 55%, #061022 100%);
}

.ins-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.ins-content {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1300px;
  padding-bottom: 60px;
}

.ins-page .ins-eyebrow {
  margin: 0 0 38px !important;
  font-family: 'JetBrains Mono', 'Courier New', monospace !important;
  font-size: 16px !important;
  font-weight: 500 !important;
  letter-spacing: 0.28em !important;
  text-transform: uppercase !important;
  color: #9dc0ea !important;
  opacity: 1 !important;
}

.ins-page .ins-title {
  margin: 0 0 34px !important;
  font-size: clamp(44px, 6.2vw, 112px) !important;
  line-height: 1 !important;
  font-weight: 500 !important;
  letter-spacing: -0.05em !important;
  opacity: 1 !important;
}
.ins-page .ins-title .line { display: block; }
.ins-page .ins-title .white { color: #ffffff !important; }
.ins-page .ins-title .glow {
  color: #bfe4ff !important;
  text-shadow: 0 0 30px rgba(80, 170, 255, 0.45);
}
@supports ((-webkit-background-clip: text) or (background-clip: text)) {
  .ins-page .ins-title .glow {
    background: linear-gradient(90deg, #6fbcff 0%, #a9d8ff 22%, #ffffff 55%, #eaf6ff 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    color: transparent !important;
    text-shadow: none;
    filter: drop-shadow(0 0 26px rgba(80, 170, 255, 0.4));
    display: inline-block;
  }
}

.ins-page .ins-text {
  margin: 0 !important;
  max-width: 1100px;
  font-size: clamp(16px, 1.32vw, 24px) !important;
  line-height: 1.5 !important;
  font-weight: 400 !important;
  color: #b4c3da !important;
  opacity: 1 !important;
}

@media (max-width: 768px) {
  .ins-page { padding: 100px 24px 0; }
  .ins-page .ins-eyebrow { font-size: 12px !important; letter-spacing: 0.2em !important; margin-bottom: 24px !important; }
  .ins-page .ins-title { letter-spacing: -0.04em !important; }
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

  return <canvas ref={ref} className="ins-canvas" />;
};

const Insights = () => {
  return (
    <>
      <style>{css}</style>
      <div className="ins-page">
        <NetworkBg />

        <div className="ins-content">
          <h4 className="ins-eyebrow">INSIGHTS</h4>

          <h1 className="ins-title">
            <span className="line white">Ideas for a simpler,</span>
            <span className="line glow">smarter everyday.</span>
          </h1>

          <p className="ins-text">
            Technology articles, practical product thinking and delivery
            guidance from the S3 team.
          </p>
        </div>
      </div>
    </>
  );
};

export default Insights;