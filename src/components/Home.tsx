import type { CSSProperties } from "react";
import { about, capabilities, experience, profile, projects, stats } from "../content";
import ContactForm from "./ContactForm";
import ProjectVisual from "./ProjectVisual";
import Toolkit from "./Toolkit";

function SectionHead({ number, label, title, text }: { number: string; label: string; title: string; text?: string }) {
  return (
    <div className="section-head">
      <p className="eyebrow">{number} / {label}</p>
      <h2>{title}</h2>
      {text && <p className="muted">{text}</p>}
    </div>
  );
}

/** Turns **text** into highlighted text. */
function highlight(text: string) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

function Home() {
  return (
    <>
      <section className="hero wrap">
        <p className="status"><span /> {profile.role} · Node.js &amp; NestJS</p>
        <h1>
          <span className="first">{profile.firstName}</span>
          <span className="second">
            <img className="portrait-pill" src={profile.photo} alt={`${profile.firstName} ${profile.lastName}`} />
            <em>{profile.lastName}</em>
          </span>
        </h1>
        <div className="hero-foot">
          <p className="tagline">{profile.tagline}</p>
          <div>
            <p className="muted">Currently at <strong>{profile.current}</strong></p>
            <div className="actions">
              <a className="pill solid" href="#work">View selected work →</a>
              <a href={profile.resume} target="_blank">Résumé ↗</a>
            </div>
          </div>
        </div>
      </section>

      <Toolkit />

      <section id="work" className="section wrap">
        <SectionHead number="01" label="Selected work" title="Backends I've designed and built." text="Work across payments, realtime messaging, inventory and authentication." />
        <div className="stack">
          {projects.map((project, i) => (
            <a key={project.slug} href={`#/projects/${project.slug}`} className="card" style={{ "--i": i } as CSSProperties}>
              <ProjectVisual project={project} />
              <div>
                <p className="meta"><span>{String(i + 1).padStart(2, "0")}</span><span>{project.category}</span></p>
                <h3>{project.title}</h3>
                <p className="muted">{project.summary}</p>
                <ul className="tags">{project.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="experience" className="section wrap">
        <SectionHead number="02" label="Experience" title="A track record built in production." />
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.company}>
              <p className="period">{job.period}</p>
              <div>
                <h3>{job.role}</h3>
                <p className="company">{job.company}</p>
                {job.summary && <p className="summary">{highlight(job.summary)}</p>}
                <ul className="tags">{job.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="capabilities" className="section wrap">
        <SectionHead number="03" label="Capabilities" title="From schema to production." />
        <div className="grid three">
          {capabilities.map((c, i) => (
            <article key={c.title} className="panel">
              <p className="meta"><span>{String(i + 1).padStart(2, "0")} / {String(capabilities.length).padStart(2, "0")}</span></p>
              <h3>{c.title}</h3>
              <p className="muted">{c.text}</p>
              <ul className="tags">{c.skills.map((s) => <li key={s}>{s}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="section wrap">
        <SectionHead number="04" label="About" title="The person behind the APIs." />
        <div className="about">
          <img src={profile.photo} alt={`Portrait of ${profile.firstName} ${profile.lastName}`} loading="lazy" />
          <div>
            {about.map((p) => <p key={p}>{p}</p>)}
            <dl className="stats">
              {stats.map((s) => (
                <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="contact" className="section wrap">
        <SectionHead number="05" label="Contact" title="Let's build something reliable." text="Have a backend problem or a role in mind? Send a message." />
        <div className="contact">
          <div>
            <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <ul className="socials">
              {profile.socials.map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a></li>
              ))}
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

export default Home;
