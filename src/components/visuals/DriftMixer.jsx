import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../../hooks";
import "./drift.css";

const STEMS = [
  { id: "rain", label: "Rain", color: [122, 167, 217], freq: 0.05, speed: 1.6 },
  { id: "waves", label: "Waves", color: [95, 182, 176], freq: 0.018, speed: 0.6 },
  { id: "fire", label: "Fire", color: [217, 138, 90], freq: 0.09, speed: 2.6 },
  { id: "wind", label: "Wind", color: [154, 160, 185], freq: 0.03, speed: 1.0 },
];

export default function DriftMixer() {
  const canvasRef = useRef(null);
  const [mix, setMix] = useState({
    rain: { on: true, level: 0.62 },
    waves: { on: true, level: 0.4 },
    fire: { on: false, level: 0.3 },
    wind: { on: true, level: 0.28 },
  });
  const mixRef = useRef(mix);
  useEffect(() => {
    mixRef.current = mix;
  }, [mix]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf = 0,
      w,
      h,
      dpr;
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const reduced = prefersReducedMotion();

    // smoothed amplitudes
    const amp = { rain: 0, waves: 0, fire: 0, wind: 0 };

    const draw = (now) => {
      const t = reduced ? 0 : now / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      STEMS.forEach((s, i) => {
        const cur = mixRef.current[s.id];
        const target = cur.on ? cur.level : 0;
        amp[s.id] += (target - amp[s.id]) * 0.06;
        const a = amp[s.id];
        if (a < 0.005) return;

        const baseY = h * (0.42 + i * 0.15);
        const amplitude = a * h * 0.16;
        const [r, g, b] = s.color;

        ctx.beginPath();
        ctx.moveTo(0, baseY);
        for (let x = 0; x <= w; x += 6) {
          const y =
            baseY +
            Math.sin(x * s.freq + t * s.speed) * amplitude +
            Math.sin(x * s.freq * 0.4 - t * s.speed * 0.7) * amplitude * 0.4;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fillStyle = `rgba(${r},${g},${b},${0.12 + a * 0.12})`;
        ctx.fill();

        ctx.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const y =
            baseY +
            Math.sin(x * s.freq + t * s.speed) * amplitude +
            Math.sin(x * s.freq * 0.4 - t * s.speed * 0.7) * amplitude * 0.4;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${r},${g},${b},${0.4 + a * 0.4})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const toggle = (id) => setMix((m) => ({ ...m, [id]: { ...m[id], on: !m[id].on } }));
  const setLevel = (id, level) =>
    setMix((m) => ({ ...m, [id]: { on: true, level } }));

  return (
    <div className="drift" aria-hidden="true">
      <div className="drift-visual">
        <canvas ref={canvasRef} className="drift-canvas" />
        <div className="drift-moon" />
        <span className="drift-status mono">● now playing — your mix</span>
      </div>

      <div className="drift-board">
        {STEMS.map((s) => {
          const st = mix[s.id];
          return (
            <div key={s.id} className={`drift-row ${st.on ? "on" : ""}`}>
              <button
                className="drift-toggle"
                onClick={() => toggle(s.id)}
                style={{ "--c": `rgb(${s.color.join(",")})` }}
                aria-pressed={st.on}
              >
                <span />
              </button>
              <span className="drift-label">{s.label}</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={st.level}
                onChange={(e) => setLevel(s.id, parseFloat(e.target.value))}
                style={{ "--c": `rgb(${s.color.join(",")})`, "--v": `${st.level * 100}%` }}
                aria-label={`${s.label} level`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
