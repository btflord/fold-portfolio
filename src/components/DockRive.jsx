import { useEffect } from "react";
import { useRive, useStateMachineInput } from "@rive-app/react-canvas";

/*
  Rive-driven gold selector for the dock. Mounted only when DockNav receives a
  `riveSrc` — author a dock animation in the Rive editor with a state machine
  "Dock" exposing a number input "active" (0–3), export to /public/rive/dock.riv,
  then render <DockNav riveSrc="/rive/dock.riv" />.

  The overlay is absolutely positioned on top of the SVG icons so the authored
  glow tracks whichever slot `active` points at.
*/
export default function DockRive({ src, active, stateMachine = "Dock" }) {
  const { rive, RiveComponent } = useRive({
    src,
    stateMachines: stateMachine,
    autoplay: true,
  });

  const activeInput = useStateMachineInput(rive, stateMachine, "active", active);

  useEffect(() => {
    if (activeInput) activeInput.value = active;
  }, [active, activeInput]);

  return <RiveComponent className="dock-rive" />;
}
