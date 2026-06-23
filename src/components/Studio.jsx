import { useInView } from "../hooks";
import { studio } from "../data/projects";
import RiveInteractive from "./RiveInteractive";
import Parallax from "./Parallax";
import "./studio.css";

export default function Studio() {
  const [ref, inView] = useInView();

  return (
    <section className="section studio" id="studio" ref={ref}>
      <div className="wrap studio-grid">
        <div className="studio-left">
          <p className={`mono eyebrow reveal ${inView ? "in" : ""}`}>The practice</p>
          <h2 className={`display h-lg studio-statement reveal ${inView ? "in" : ""}`} style={{ "--rd": "60ms" }}>
            Motion is not decoration. It is how a product explains itself.
          </h2>
          <p className={`studio-body reveal ${inView ? "in" : ""}`} style={{ "--rd": "140ms" }}>
            {studio.statement} We work end-to-end — from the first prototype to a shipping design
            system — and we treat the interactive layer as a first-class material, prototyped in
            real runtimes like Rive rather than faked in slides.
          </p>

          <ul className={`studio-caps reveal ${inView ? "in" : ""}`} style={{ "--rd": "220ms" }}>
            {studio.capabilities.map((c) => (
              <li key={c}>
                <span className="cap-dot" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        <Parallax speed={0.05} className={`studio-right reveal ${inView ? "in" : ""}`} style={{ "--rd": "180ms" }} data-hover>
          <RiveInteractive />
        </Parallax>
      </div>
    </section>
  );
}
