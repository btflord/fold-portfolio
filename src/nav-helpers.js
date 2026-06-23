import { useNavigate, useLocation } from "react-router-dom";

/* One navigation primitive used by Nav and the Dock.
   - target starting with "/" → route navigation (scrolls to top)
   - otherwise → a section id on the home page (navigates home first if needed) */
export function useGo() {
  const navigate = useNavigate();
  const loc = useLocation();
  return (target) => {
    if (target.startsWith("/")) {
      navigate(target);
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    const scroll = () => document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    if (loc.pathname === "/") {
      scroll();
    } else {
      navigate("/");
      setTimeout(scroll, 90);
    }
  };
}
