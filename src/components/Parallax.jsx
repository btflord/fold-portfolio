import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../hooks";

/* Lightweight scroll parallax. Translates the element relative to its distance
   from the viewport centre, so it sits naturally when centred and drifts at the
   edges. rAF-throttled, honours reduced-motion. */
export default function Parallax({
  speed = 0.1,
  axis = "y",
  as: Tag = "div",
  className = "",
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const fromCenter = r.top + r.height / 2 - vh / 2;
      const shift = -fromCenter * speed;
      el.style.transform =
        axis === "x" ? `translate3d(${shift.toFixed(1)}px,0,0)` : `translate3d(0,${shift.toFixed(1)}px,0)`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [speed, axis]);

  return (
    <Tag ref={ref} className={className} style={{ willChange: "transform", ...style }} {...rest}>
      {children}
    </Tag>
  );
}
