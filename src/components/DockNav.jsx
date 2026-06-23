import { useEffect, useState } from "react";
import { useGo } from "../nav-helpers";
import DockRive from "./DockRive";
import "./dock.css";

/* Dark-mode dock. Mirrors public/dock-dark.svg, but the gold selector ring
   moves between slots interactively. When `riveSrc` is provided it hands the
   active index to a Rive state machine (number input "active"); otherwise the
   CSS/SVG selector below drives the glow. */

const SLOTS = [
  { id: "grid", cx: 130, target: "work", section: "work", label: "Work" },
  { id: "bars", cx: 240, target: "/work/pulse", label: "Analytics" },
  { id: "layers", cx: 350, target: "studio", section: "studio", label: "Studio" },
  { id: "card", cx: 460, target: "contact", section: "contact", label: "Contact" },
];

function Icon({ id, active }) {
  const stroke = active ? "#f3f3f1" : "#cfcfce";
  if (id === "grid")
    return (
      <g fill="none" stroke={stroke} strokeWidth="2.2">
        <rect x="116" y="61" width="12" height="12" rx="3" />
        <rect x="132" y="61" width="12" height="12" rx="3" />
        <rect x="116" y="77" width="12" height="12" rx="3" />
        <rect x="132" y="77" width="12" height="12" rx="3" />
      </g>
    );
  if (id === "bars")
    return (
      <g stroke={stroke} strokeWidth="4" strokeLinecap="round">
        <line x1="231" y1="88" x2="231" y2="76" />
        <line x1="240" y1="88" x2="240" y2="64" />
        <line x1="249" y1="88" x2="249" y2="70" />
      </g>
    );
  if (id === "layers")
    return (
      <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round">
        <path d="M350 60 L370 71 L350 82 L330 71 Z" />
        <path d="M330 78 L350 89 L370 78" />
      </g>
    );
  return (
    <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round">
      <rect x="442" y="62" width="38" height="27" rx="5" />
      <line x1="442" y1="71" x2="480" y2="71" />
    </g>
  );
}

export default function DockNav({ show, theme, onToggleTheme, riveSrc }) {
  const [active, setActive] = useState(0);
  const navTo = useGo();
  const dx = SLOTS[active].cx - SLOTS[0].cx;

  // keep the dock's active icon in sync with the section in view (home only)
  useEffect(() => {
    if (!show) return;
    const map = SLOTS.map((s) => (s.section ? document.getElementById(s.section) : null));
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!vis) return;
        const i = map.findIndex((el) => el === vis.target);
        if (i >= 0) setActive(i);
      },
      { threshold: [0.3, 0.6] }
    );
    map.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [show]);

  const go = (i) => {
    setActive(i);
    navTo(SLOTS[i].target);
  };

  return (
    <div className={`dock ${show ? "dock--show" : ""}`} role="navigation" aria-label="Dark mode dock">
      <svg className="dock-svg" viewBox="0 0 580 150" aria-hidden="true">
        <defs>
          <linearGradient id="dn-pill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#202023" />
            <stop offset="1" stopColor="#0d0d0f" />
          </linearGradient>
          <linearGradient id="dn-gold" x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0" stopColor="#fce9a6" />
            <stop offset="0.4" stopColor="#e2a93c" />
            <stop offset="0.7" stopColor="#b9842a" />
            <stop offset="1" stopColor="#f4d98a" />
          </linearGradient>
          <radialGradient id="dn-glowfill" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#e2a93c" stopOpacity="0.4" />
            <stop offset="1" stopColor="#e2a93c" stopOpacity="0" />
          </radialGradient>
          <filter id="dn-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect x="15" y="25" width="550" height="100" rx="36" fill="url(#dn-pill)" />
        <rect x="15.5" y="25.5" width="549" height="99" rx="35.5" fill="none" stroke="#fff" strokeOpacity="0.07" />

        <g stroke="#fff" strokeOpacity="0.08" strokeWidth="1">
          <line x1="185" y1="55" x2="185" y2="95" />
          <line x1="295" y1="55" x2="295" y2="95" />
          <line x1="405" y1="55" x2="405" y2="95" />
        </g>

        {/* moving gold selector — hidden when Rive is driving the glow */}
        {!riveSrc && (
          <g className="dock-selector" style={{ transform: `translateX(${dx}px)` }}>
            <circle cx="130" cy="75" r="48" fill="url(#dn-glowfill)" className="dock-glow" />
            <rect x="95" y="40" width="70" height="70" rx="20" fill="#000" fillOpacity="0.25" />
            <g filter="url(#dn-glow)">
              <rect x="95" y="40" width="70" height="70" rx="20" fill="none" stroke="url(#dn-gold)" strokeWidth="4" className="dock-ring" />
            </g>
            <rect x="95" y="40" width="70" height="70" rx="20" fill="none" stroke="url(#dn-gold)" strokeWidth="2" />
          </g>
        )}

        {SLOTS.map((s, i) => (
          <Icon key={s.id} id={s.id} active={i === active} />
        ))}

        {/* hit areas */}
        {SLOTS.map((s, i) => (
          <rect
            key={s.id}
            x={s.cx - 50}
            y="35"
            width="100"
            height="80"
            fill="transparent"
            className="dock-hit"
            onClick={() => go(i)}
            role="button"
            aria-label={s.label}
          />
        ))}
      </svg>

      {riveSrc && <DockRive src={riveSrc} active={active} />}

      <button className="dock-theme" onClick={onToggleTheme} aria-label="Toggle light / dark">
        {theme === "dark" ? "☼" : "☾"}
      </button>
    </div>
  );
}
