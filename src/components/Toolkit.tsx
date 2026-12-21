import {
  siApachekafka, siDocker, siExpress, siGit, siGithubactions, siJest, siKubernetes, siMongodb,
  siMysql, siNestjs, siNodedotjs, siPostgresql, siPrisma, siRabbitmq, siRedis, siSequelize,
  siSocketdotio, siSwagger, siTypeorm, siTypescript,
} from "simple-icons";

const tools = [
  siNodedotjs, siTypescript, siNestjs, siExpress, siPostgresql, siMysql, siMongodb, siRedis,
  siRabbitmq, siApachekafka, siDocker, siKubernetes, siGithubactions, siPrisma, siTypeorm,
  siSequelize, siSocketdotio, siSwagger, siJest, siGit,
];

function Toolkit() {
  return (
    <section className="toolkit">
      <div className="wrap">
        <p className="eyebrow">The toolkit</p>
      </div>
      <div className="marquee">
        {/* Rendered twice so the loop has no gap; the copy is hidden from screen readers. */}
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {tools.map((tool) => (
              <li key={tool.slug}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={tool.path} /></svg>
                {tool.title}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

export default Toolkit;
