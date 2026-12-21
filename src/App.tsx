import { useEffect, useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./components/Home";
import ProjectPage from "./components/ProjectPage";
import { projects } from "./content";

function App() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const update = () => setHash(window.location.hash);
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  // "#/projects/<slug>" shows a project page; any other hash is a section of the home page.
  const project = projects.find((p) => hash === `#/projects/${p.slug}`);

  useEffect(() => {
    const target = !project && hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash, project]);

  return (
    <>
      <Header />
      <main id="top">{project ? <ProjectPage project={project} /> : <Home />}</main>
      <Footer />
    </>
  );
}

export default App;
