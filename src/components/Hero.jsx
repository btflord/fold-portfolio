import { Suspense, lazy } from "react";
import { projects } from "../data/projects";
import { useGo } from "../nav-helpers";
import "./hero.css";

// 3D is heavy — load it lazily so first paint isn't blocked.
const Hero3D = lazy(() => import("./Hero3D"));

export default function Hero({ theme }) {
  const go = useGo();
  const dark = theme === "dark";

  return (
    <section className="hero" id="top">
      <div className="hero-canvas-wrap" aria-hidden="true">
        <Suspense fallback={<div className="hero-canvas-fallback" />}>
          <Hero3D projects={projects} onSelect={(id) => go(`/work/${id}`)} dark={dark} />
        </Suspense>
      </div>

      <div className="wrap hero-inner">
        <p className="mono eyebrow">Product Design Practice — Est. 2019</p>
        <h1 className="display hero-title">
          We design products
          <br />
          people <span className="serif hero-it">actually feel</span>.
        </h1>
        <p className="hero-sub">
          Fold builds the interfaces, motion systems, and brand for SaaS, consumer, and B2B
          products. Spin the panels — each one opens a live, interactive case study.
        </p>

        <div className="hero-meta mono">
          <span>06 selected works</span>
          <span className="hero-sep" />
          <button className="hero-scroll" onClick={() => go("work")}>
            Browse the index <em>↓</em>
          </button>
        </div>
      </div>

      <div className="hero-marquee" aria-hidden="true">
        <div className="hm-track mono">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              Interface&nbsp;&nbsp;·&nbsp;&nbsp;Motion&nbsp;&nbsp;·&nbsp;&nbsp;Systems&nbsp;&nbsp;·&nbsp;&nbsp;Brand&nbsp;&nbsp;·&nbsp;&nbsp;Prototyping&nbsp;&nbsp;·&nbsp;&nbsp;Front-end&nbsp;&nbsp;·&nbsp;&nbsp;3D&nbsp;&nbsp;·&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
