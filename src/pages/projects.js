import React from "react";
import "./projects.css";

const PROJECTS = [
  { title: "TaskMaster — Productivity App", desc: "Full-stack task manager with real-time collaboration." },
  { title: "Designly — Portfolio CMS", desc: "Headless CMS & static site generator for designers." },
  { title: "InsightDash — Analytics Dashboard", desc: "Interactive analytics dashboards." }
];

export default function Projects() {
  return (
    <section className="page page-projects">
      <div className="container">
        <h2>Projects</h2>
        <div className="projects-grid">
          {PROJECTS.map((p) => (
            <article key={p.title} className="project-card">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}