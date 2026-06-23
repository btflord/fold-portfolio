import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import WorkIndex from "../components/WorkIndex";
import Studio from "../components/Studio";
import Contact from "../components/Contact";

export default function Home({ theme }) {
  const loc = useLocation();

  // when arriving from another page with a section request, scroll to it
  useEffect(() => {
    const id = loc.state?.scrollTo;
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60);
    else window.scrollTo(0, 0);
  }, [loc]);

  return (
    <main>
      <Hero theme={theme} />
      <WorkIndex />
      <Studio />
      <Contact />
    </main>
  );
}
