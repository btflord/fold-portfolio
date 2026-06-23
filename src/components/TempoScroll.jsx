import { useEffect, useMemo, useRef, useState } from "react";
import "./tempo.css";

/* Project 01 — a pinned, full-screen music player whose PLAYHEAD is the scroll
   position. The section is tall; a sticky screen holds while your scroll scrubs
   the track end-to-end. One progress value (0..1) drives waveform, time,
   artwork hue, and the section/lyric reveal. */

const TOTAL = 228; // seconds
const BARS = 72;

const SECTIONS = [
  { to: 0.1, label: "Intro", line: "a room, before the lights" },
  { to: 0.34, label: "Verse", line: "you said stay for one more" },
  { to: 0.52, label: "Pre", line: "and the floor started to lift" },
  { to: 0.78, label: "Chorus", line: "so we moved like the night was ours" },
  { to: 0.92, label: "Bridge", line: "quieter now — just breathing" },
  { to: 1.01, label: "Outro", line: "and the room goes dark again" },
];

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

export default function TempoScroll({ project }) {
  const wrapRef = useRef(null);
  const [p, setP] = useState(0);

  // stable waveform shape
  const heights = useMemo(() => {
    const out = [];
    let seed = 7;
    for (let i = 0; i < BARS; i++) {
      seed = (seed * 9301 + 49297) % 233280;
      const r = seed / 233280;
      const env = Math.sin((i / BARS) * Math.PI); // taller in the middle
      out.push(0.25 + (0.35 + r * 0.55) * (0.5 + env * 0.5));
    }
    return out;
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let raf = 0;
    let last = -1;
    // Poll layout every frame: robust to environments where programmatic
    // scrolls don't emit 'scroll' events, and smoother than event-driven.
    const tick = () => {
      const rect = el.getBoundingClientRect();
      const dist = el.offsetHeight - window.innerHeight;
      const np = dist > 0 ? clamp(-rect.top / dist, 0, 1) : 0;
      // only re-render when the section is on screen and the value moved
      if (rect.bottom > -200 && rect.top < window.innerHeight + 200 && Math.abs(np - last) > 0.0015) {
        last = np;
        setP(np);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const section = SECTIONS.find((s) => p < s.to) || SECTIONS[SECTIONS.length - 1];
  const playIdx = p * BARS;

  return (
    <section className="tempo" id={`project-${project.id}`} style={{ "--ac": `var(${project.accent})` }}>
      <div className="tempo-pin" ref={wrapRef}>
        <div className="tempo-screen">
          {/* giant ghosted section word */}
          <div className="tempo-ghost" key={section.label}>
            {section.label}
          </div>

          <div className="tempo-head wrap">
            <span className="mono">{project.no} / 06 — {project.category}</span>
            <h3 className="tempo-name display">{project.name}</h3>
            <p className="tempo-tag serif">{project.tagline}</p>
          </div>

          <div className="tempo-player">
            <div className="tempo-art" style={{ filter: `hue-rotate(${p * 90}deg)` }}>
              <div className="tempo-art-glow" style={{ opacity: 0.4 + 0.6 * Math.sin(playIdx) ** 2 }} />
              <span className="mono tempo-art-tag">Fold Sessions</span>
              <span className="tempo-art-title">Nightshift</span>
            </div>

            <div className="tempo-now">
              <div className="tempo-meta">
                <span className="tempo-sec mono">{section.label}</span>
                <span className="tempo-lyric" key={section.line}>
                  {section.line}
                </span>
              </div>

              <div className="tempo-wave" role="img" aria-label="waveform">
                {heights.map((h, i) => {
                  const played = i < playIdx;
                  const near = Math.max(0, 1 - Math.abs(i - playIdx) / 4);
                  const scale = 1 + near * 0.5;
                  return (
                    <span
                      key={i}
                      className={`tempo-bar ${played ? "played" : ""}`}
                      style={{ height: `${h * 100 * scale}%`, opacity: played ? 1 : 0.28 }}
                    />
                  );
                })}
                <span className="tempo-playhead" style={{ left: `${p * 100}%` }} />
              </div>

              <div className="tempo-time mono">
                <span>{fmt(p * TOTAL)}</span>
                <div className="tempo-scrub">
                  <div className="tempo-scrub-fill" style={{ width: `${p * 100}%` }} />
                </div>
                <span>{fmt(TOTAL)}</span>
              </div>
            </div>
          </div>

          <div className="tempo-cue mono" style={{ opacity: clamp(1 - p * 4, 0, 1) }}>
            scroll to play ↓
          </div>
        </div>
      </div>

      {/* case recap, normal flow after the pin */}
      <div className="tempo-recap wrap">
        <div className="tempo-recap-cols">
          <div>
            <span className="mono project-coltitle">Challenge</span>
            <p>{project.problem}</p>
          </div>
          <div>
            <span className="mono project-coltitle">Approach</span>
            <p>{project.approach}</p>
          </div>
        </div>
        <div className="tempo-recap-out">
          {project.outcomes.map((o) => (
            <div key={o.v} className="outcome">
              <span className="outcome-k">{o.k}</span>
              <span className="outcome-v mono">{o.v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
