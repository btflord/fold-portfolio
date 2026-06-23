import "./footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">
            Fold<sup>®</sup>
          </span>
          <p className="footer-tag">Product design practice — interface, motion &amp; systems.</p>
        </div>

        <div className="footer-cols mono">
          <div>
            <span className="footer-h">Sitemap</span>
            <a href="#work">Work</a>
            <a href="#studio">Studio</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <span className="footer-h">Elsewhere</span>
            <a href="#" onClick={(e) => e.preventDefault()}>Dribbble</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Read.cv</a>
            <a href="#" onClick={(e) => e.preventDefault()}>LinkedIn</a>
          </div>
        </div>
      </div>

      <div className="wrap footer-base mono">
        <span>© {year} Fold Studio</span>
        <span>Built with React · Rive · code-drawn visuals</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
