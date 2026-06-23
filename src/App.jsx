import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import DockNav from "./components/DockNav";
import Home from "./pages/Home";
import ProjectPage from "./pages/ProjectPage";

function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem("fold-theme") || "light");
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("fold-theme", theme);
  }, [theme]);
  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  return [theme, toggle];
}

function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? h.scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="scroll-progress" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />;
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  return (
    <>
      <Cursor />
      <ScrollProgress />
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <Routes>
        <Route path="/" element={<Home theme={theme} />} />
        <Route path="/work/:id" element={<ProjectPage />} />
        <Route path="*" element={<Home theme={theme} />} />
      </Routes>
      <Footer />
      <DockNav show={theme === "dark"} theme={theme} onToggleTheme={toggleTheme} />
    </>
  );
}
