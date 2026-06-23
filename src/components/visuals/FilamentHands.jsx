import { useRef } from "react";
import { useScrollProgress } from "../../hooks";
import "./filament.css";

/* Sculptural hands suspended on gold filaments, engraved with brand words.
   Scroll progress draws the filament network and surfaces the engraving. */

const WORDS = [
  { t: "THE FINAL TOUCH", x: 175, y: 150, s: 17, at: 0.08, rot: -6 },
  { t: "WE TOUCHED — AND THE WORLD CHANGED", x: 95, y: 300, s: 11, at: 0.2, rot: -3 },
  { t: "MADE OF THE TOUCH", x: 190, y: 360, s: 12, at: 0.32, rot: 2 },
  { t: "WHAT REMAINS", x: 150, y: 560, s: 13, at: 0.46, rot: -2 },
  { t: "STAYS FOREVER", x: 120, y: 612, s: 18, at: 0.58, rot: -5 },
  { t: "LOVE · TRUST · HOPE", x: 200, y: 660, s: 11, at: 0.7, rot: 3 },
  { t: "ETERNITY", x: 250, y: 700, s: 12, at: 0.8, rot: 0 },
];

// filament anchors: from top edge to points on the forms
const FILAMENTS = [
  [60, 0, 150, 170],
  [150, 0, 210, 150],
  [250, 0, 235, 210],
  [330, 0, 250, 250],
  [120, 0, 175, 320],
  [40, 0, 120, 360],
  [300, 0, 260, 430],
  [210, 0, 200, 470],
  [90, 0, 150, 560],
  [280, 0, 240, 600],
  [180, 0, 195, 650],
  [350, 0, 270, 690],
];

export default function FilamentHands() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);

  return (
    <div className="filament" ref={ref} aria-hidden="true">
      <svg viewBox="0 0 380 760" className="fl-svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="fl-bg" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0" stopColor="#d8d7d2" />
            <stop offset="1" stopColor="#c9c8c3" />
          </linearGradient>
          <linearGradient id="fl-stone" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#efeee9" />
            <stop offset="0.6" stopColor="#dad9d3" />
            <stop offset="1" stopColor="#c2c1bb" />
          </linearGradient>
          <filter id="fl-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.06" />
            </feComponentTransfer>
            <feComposite operator="over" in2="SourceGraphic" />
          </filter>
        </defs>

        <rect width="380" height="760" fill="url(#fl-bg)" />

        {/* upper descending hand form */}
        <path
          className="fl-form"
          d="M150 110 C 210 120, 250 175, 245 235 C 242 280, 210 305, 200 345 C 192 380, 150 380, 130 350 C 110 320, 120 285, 122 250 C 124 200, 110 140, 150 110 Z"
        />
        {/* lower receiving hand form */}
        <path
          className="fl-form"
          d="M150 520 C 215 525, 268 565, 272 625 C 274 668, 240 705, 200 712 C 165 718, 130 700, 122 665 C 113 625, 118 565, 150 520 Z"
        />

        {/* filaments draw with scroll */}
        <g className="fl-strings">
          {FILAMENTS.map(([x1, y1, x2, y2], i) => {
            const len = Math.hypot(x2 - x1, y2 - y1);
            const local = Math.min(1, Math.max(0, (p - 0.02 - i * 0.03) / 0.4));
            return (
              <g key={i}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  className="fl-string"
                  strokeDasharray={len}
                  strokeDashoffset={len * (1 - local)}
                />
                <circle cx={x2} cy={y2} r="2" className="fl-node" opacity={local} />
              </g>
            );
          })}
        </g>

        {/* engraved gold words */}
        {WORDS.map((w, i) => {
          const local = Math.min(1, Math.max(0, (p - w.at) / 0.12));
          return (
            <text
              key={i}
              x={w.x}
              y={w.y}
              className="fl-word"
              fontSize={w.s}
              transform={`rotate(${w.rot} ${w.x} ${w.y})`}
              style={{
                opacity: local,
                letterSpacing: `${0.06 + (1 - local) * 0.4}em`,
              }}
              textAnchor="middle"
            >
              {w.t}
            </text>
          );
        })}

        <rect width="380" height="760" filter="url(#fl-grain)" opacity="0.5" pointerEvents="none" />
      </svg>
    </div>
  );
}
