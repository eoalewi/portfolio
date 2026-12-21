import type { Project } from "../content";
import ProjectVisual from "./ProjectVisual";

function ProjectPage({ project }: { project: Project }) {
  return (
    <article className="project wrap">
      <a href="#work" className="muted">← All work</a>
      <p className="eyebrow">{project.category}</p>
      <h1>{project.title}</h1>
      <p className="lead">{project.overview}</p>
      <div className="actions">
        {project.repo && <a className="pill solid" href={project.repo} target="_blank" rel="noreferrer">View code ↗</a>}
        {project.live && <a className="pill outline" href={project.live} target="_blank" rel="noreferrer">Live site ↗</a>}
      </div>
      <ProjectVisual project={project} />
      <h2>Highlights</h2>
      <ul className="points">{project.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
      <ul className="tags">{project.tags.map((t) => <li key={t}>{t}</li>)}</ul>
    </article>
  );
}

export default ProjectPage;
