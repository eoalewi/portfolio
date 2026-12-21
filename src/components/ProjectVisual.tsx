import type { Project } from "../content";

function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className="visual">
      <img src={project.image} alt={`Illustration for ${project.title}`} loading="lazy" />
    </div>
  );
}

export default ProjectVisual;
