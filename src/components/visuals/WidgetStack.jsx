import { useState } from "react";
import "./widget.css";

const MOODS = {
  Azure: ["#2f6bff", "#5aa6ff"],
  Ember: ["#ff3b4e", "#ff7a3d"],
  Violet: ["#7d72c4", "#b18cff"],
  Pine: ["#1f7a5a", "#5fcf9e"],
};

function Widget({ label, sub, count, grad, fanned, onToggle }) {
  const sheets = [0, 1, 2];
  return (
    <button
      className={`wg-card ${fanned ? "fanned" : ""}`}
      onClick={onToggle}
      aria-label={`${label} widget`}
    >
      <div className="wg-top" style={{ background: `linear-gradient(135deg, ${grad[0]}, ${grad[1]})` }}>
        {sheets.map((s) => (
          <span
            key={s}
            className="wg-sheet"
            style={{
              "--i": s,
              transform: fanned
                ? `translateX(${(s - 1) * 34}px) translateY(${-s * 4}px) rotate(${(s - 1) * 9}deg)`
                : `translateX(${(s - 1) * 7}px) translateY(${-s * 2}px) rotate(${(s - 1) * 3}deg)`,
            }}
          >
            <i /> <i /> <i />
          </span>
        ))}
      </div>
      <div className="wg-bottom">
        <div className="wg-row">
          <div>
            <div className="wg-title">{label}</div>
            <div className="wg-sub">{sub}</div>
          </div>
          <span className="wg-more">···</span>
        </div>
        <div className="wg-count">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="4" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
            <rect x="8" y="8" width="14" height="14" rx="2" fill="currentColor" />
          </svg>
          {count} Files
        </div>
      </div>
    </button>
  );
}

export default function WidgetStack() {
  const [mood, setMood] = useState("Azure");
  const [mood2, setMood2] = useState("Ember");
  const [fan, setFan] = useState(null);

  return (
    <div className="widget" aria-hidden="true">
      <div className="wg-grid">
        <Widget
          label="Work files"
          sub="Notes & More"
          count="2 386"
          grad={MOODS[mood]}
          fanned={fan === 0}
          onToggle={() => setFan(fan === 0 ? null : 0)}
        />
        <Widget
          label="Inspiration"
          sub="Saved & Synced"
          count="1 094"
          grad={MOODS[mood2]}
          fanned={fan === 1}
          onToggle={() => setFan(fan === 1 ? null : 1)}
        />
      </div>

      <div className="wg-moods">
        <span className="mono">mood</span>
        {Object.entries(MOODS).map(([name, g]) => (
          <button
            key={name}
            className={`wg-chip ${mood === name ? "on" : ""}`}
            onClick={() => {
              setMood(name);
              setMood2(Object.keys(MOODS).find((m) => m !== name) || name);
            }}
            style={{ background: `linear-gradient(135deg, ${g[0]}, ${g[1]})` }}
            title={name}
          />
        ))}
      </div>
    </div>
  );
}
