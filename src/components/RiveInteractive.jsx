import { useEffect, useRef, useState } from "react";
import { useRive, useStateMachineInput, Layout, Fit, Alignment } from "@rive-app/react-canvas";
import "./rive.css";

/*
  Live Rive runtime sandbox.

  By default this loads Rive's public demo file so the integration is provably
  running in the browser. To swap in your own designer-authored animation:
    1. Export a .riv from the Rive editor.
    2. Drop it in /public/rive/<name>.riv
    3. Pass src="/rive/<name>.riv" and the matching stateMachine name.

  The component wires the canonical Rive interactions: runtime play/pause,
  a boolean hover input, and a trigger input — each applied only if the loaded
  state machine actually exposes it (useStateMachineInput returns null otherwise).
*/

const DEFAULT_SRC = "https://cdn.rive.app/animations/vehicles.riv";
const DEFAULT_SM = "bumpy";

export default function RiveInteractive({
  src = DEFAULT_SRC,
  stateMachine = DEFAULT_SM,
  artboard,
}) {
  const [status, setStatus] = useState("loading");
  const watchdog = useRef(0);

  const { rive, RiveComponent } = useRive({
    src,
    artboard,
    stateMachines: stateMachine,
    autoplay: true,
    layout: new Layout({ fit: Fit.Contain, alignment: Alignment.Center }),
    onLoad: () => setStatus("ready"),
    onLoadError: () => setStatus("error"),
  });

  // optional state-machine inputs — null-safe if the file doesn't define them
  const hover = useStateMachineInput(rive, stateMachine, "Hover");
  const press = useStateMachineInput(rive, stateMachine, "Press");

  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    watchdog.current = window.setTimeout(() => {
      setStatus((s) => (s === "loading" ? "error" : s));
    }, 4000);
    return () => window.clearTimeout(watchdog.current);
  }, []);

  const toggle = () => {
    if (!rive) return;
    if (playing) rive.pause();
    else rive.play();
    setPlaying((p) => !p);
  };

  return (
    <div className="rive-lab">
      <div className="rl-head">
        <span className="mono">motion lab — live rive runtime</span>
        <span className={`rl-status rl-${status}`}>
          {status === "ready" ? "● running" : status === "error" ? "● offline" : "○ loading"}
        </span>
      </div>

      <div
        className="rl-stage"
        onMouseEnter={() => hover && (hover.value = true)}
        onMouseLeave={() => hover && (hover.value = false)}
        onClick={() => press && press.fire?.()}
      >
        {status === "error" ? (
          <div className="rl-fallback" aria-hidden="true">
            <div className="rl-orb" />
            <p className="mono">rive runtime ready — drop a .riv into /public/rive</p>
          </div>
        ) : (
          <RiveComponent className="rl-canvas" />
        )}
      </div>

      <div className="rl-controls">
        <button className="rl-btn" onClick={toggle} disabled={status !== "ready"}>
          {playing ? "❚❚ pause" : "▶ play"}
        </button>
        <span className="mono rl-hint">
          state machine: <b>{stateMachine}</b> · hover &amp; click are wired to inputs when present
        </span>
      </div>
    </div>
  );
}
