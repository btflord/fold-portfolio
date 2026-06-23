import { useState } from "react";
import "./wander.css";

const PINS = [
  { id: "a", x: 110, y: 300, day: 1, order: 1, name: "Café Lune" },
  { id: "b", x: 210, y: 210, day: 1, order: 2, name: "Old Town" },
  { id: "c", x: 330, y: 270, day: 1, order: 3, name: "Riverwalk" },
  { id: "d", x: 300, y: 140, day: 2, order: 1, name: "Hilltop Park" },
  { id: "e", x: 440, y: 120, day: 2, order: 2, name: "Market Hall" },
  { id: "f", x: 510, y: 240, day: 2, order: 3, name: "Harbor" },
  { id: "g", x: 170, y: 140, day: 3, order: 1, name: "North Gallery" },
  { id: "h", x: 430, y: 330, day: 3, order: 2, name: "Sunset Pier" },
];

const DAYS = {
  1: { title: "Old town loop", walk: "38 min walk" },
  2: { title: "Market & harbor", walk: "52 min walk" },
  3: { title: "Galleries to the pier", walk: "44 min walk" },
};

export default function WanderMap() {
  const [day, setDay] = useState(1);
  const [hover, setHover] = useState(null);

  const active = PINS.filter((p) => p.day === day).sort((a, b) => a.order - b.order);
  const route = active.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  return (
    <div className="wander" aria-hidden="true">
      <div className="wander-map">
        <svg viewBox="0 0 600 440" className="wm-svg">
          <defs>
            <pattern id="wm-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0V40" fill="none" stroke="rgba(14,15,17,0.05)" strokeWidth="1" />
            </pattern>
          </defs>

          <rect width="600" height="440" fill="#eef0ec" />
          {/* water */}
          <path d="M600 440 L600 250 Q500 230 470 300 T360 440 Z" fill="#dbe7e6" />
          {/* parks */}
          <ellipse cx="300" cy="150" rx="70" ry="48" fill="#dde8d8" />
          <ellipse cx="150" cy="320" rx="55" ry="40" fill="#dde8d8" />
          <rect width="600" height="440" fill="url(#wm-grid)" />
          {/* roads */}
          <g stroke="#ffffff" strokeWidth="6" fill="none" strokeLinecap="round">
            <path d="M0 230 H600" />
            <path d="M260 0 V440" />
            <path d="M60 60 L420 360" opacity="0.7" />
          </g>

          {/* route for the selected day (re-draws on change) */}
          <path key={day} d={route} className="wm-route" pathLength="1" />

          {/* pins */}
          {PINS.map((p) => {
            const on = p.day === day;
            const a = active.find((x) => x.id === p.id);
            return (
              <g
                key={p.id}
                transform={`translate(${p.x} ${p.y})`}
                className={`wm-pin ${on ? "on" : ""}`}
                onMouseEnter={() => setHover(p)}
                onMouseLeave={() => setHover((h) => (h?.id === p.id ? null : h))}
              >
                {on ? (
                  <>
                    <circle r="13" className="wm-pin-dot" />
                    <text className="wm-pin-no" textAnchor="middle" dy="4">
                      {a?.order}
                    </text>
                  </>
                ) : (
                  <circle r="5" className="wm-pin-off" />
                )}
              </g>
            );
          })}

          {hover && (
            <g transform={`translate(${hover.x} ${hover.y - 26})`} className="wm-tip">
              <rect x="-52" y="-18" width="104" height="26" rx="7" />
              <text textAnchor="middle" dy="-0.5">
                {hover.name}
              </text>
            </g>
          )}
        </svg>

        <div className="wm-card">
          <span className="mono">Day {day}</span>
          <h4>{DAYS[day].title}</h4>
          <p>
            {active.length} stops · {DAYS[day].walk}
          </p>
        </div>
      </div>

      <div className="wm-days">
        {[1, 2, 3].map((d) => (
          <button key={d} className={`wm-day ${day === d ? "on" : ""}`} onClick={() => setDay(d)}>
            Day {d}
          </button>
        ))}
      </div>
    </div>
  );
}
