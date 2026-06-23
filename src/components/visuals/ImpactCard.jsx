import { useEffect, useRef, useState } from "react";
import "./impact.css";

const CLIENTS = [
  { name: "NOVA", score: 72, label: "Campaign Success", desc: "Performance score and engagement statistics for Q2." },
  { name: "ATLAS", score: 88, label: "Audience Growth", desc: "Net new reach across paid and owned channels, YoY." },
  { name: "VERTEX", score: 64, label: "Retention Lift", desc: "Cohort retention after the spring lifecycle revamp." },
  { name: "HALO", score: 91, label: "Brand Recall", desc: "Aided recall in the post-launch market survey." },
];

function useCountUp(target) {
  const [val, setVal] = useState(target);
  const raf = useRef(0);
  useEffect(() => {
    const from = val;
    const start = performance.now();
    const dur = 700;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(from + (target - from) * e));
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);
  return val;
}

export default function ImpactCard() {
  const [i, setI] = useState(0);
  const c = CLIENTS[i];
  const shown = useCountUp(c.score);
  const drag = useRef({ x: 0, active: false });

  const go = (d) => setI((p) => (p + d + CLIENTS.length) % CLIENTS.length);

  // Drag only when the press starts on empty card area — never on a control,
  // and without pointer capture (which would otherwise swallow button clicks).
  const onDown = (e) => {
    if (e.target.closest("button, input, a, .ic-dots")) return;
    drag.current = { x: e.clientX, active: true };
  };
  const onUp = (e) => {
    if (!drag.current.active) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 44) go(dx < 0 ? 1 : -1);
    drag.current.active = false;
  };

  return (
    <div className="impact" aria-hidden="true">
      <div
        className="ic-card"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <header className="ic-top">
          <div className="ic-logo">
            Impact<span>.</span>
          </div>
          <div className="ic-metal" />
        </header>

        <div className="ic-body">
          <div className="ic-gauge">
            <div className="ic-hatch" style={{ height: `${100 - c.score}%` }} />
            <div className="ic-fill" style={{ height: `${c.score}%` }} />
            <div className="ic-num">
              <span className="ic-num-val">{shown}</span>
              <span className="ic-num-pct">%</span>
            </div>
          </div>

          <div className="ic-main">
            <div className="ic-switch">
              <button className="ic-arrow" onClick={() => go(-1)} aria-label="previous client">
                ←
              </button>
              <span className="ic-client mono">
                client: <b>{c.name}</b>
              </span>
              <button className="ic-arrow" onClick={() => go(1)} aria-label="next client">
                →
              </button>
            </div>
            <h4 className="ic-label">{c.label}</h4>
            <p className="ic-desc">{c.desc}</p>
            <div className="ic-dots">
              {CLIENTS.map((_, k) => (
                <span key={k} className={k === i ? "on" : ""} onClick={() => setI(k)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
