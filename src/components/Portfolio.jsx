import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import ProjectModal from "./ProjectModal";
import { site } from "../data/site";

function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="work" className="section-pad border-y border-[var(--line)] bg-[rgba(23,25,22,0.45)]">
      <div className="container-narrow">
        <motion.div
          className="mb-12 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <h2 className="section-title">Selected work</h2>
          <p className="section-copy">
            Live products and systems from public sites to internal dashboards — with source where available on{" "}
            <a className="text-[var(--accent)] underline-offset-4 hover:underline" href={site.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            .
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {site.projects.map((project, index) => (
            <motion.button
              type="button"
              key={project.name}
              className="group overflow-hidden border border-[var(--line)] bg-[var(--bg)] text-left transition hover:border-[rgba(196,165,116,0.45)]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="h-52 w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6">
                <div className="mb-3 flex flex-wrap gap-2">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span key={tech} className="text-xs tracking-wide text-[var(--accent)]">
                      {tech}
                    </span>
                  ))}
                </div>
                <h3 className="display text-2xl text-[var(--text)]">{project.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{project.blurb}</p>
              </div>
            </motion.button>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="display mb-6 text-3xl text-[var(--text)]">Also on GitHub</h3>
          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {site.moreProjects.map((project) => (
              <div
                key={project.name}
                className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-3"
              >
                <div>
                  <p className="text-lg text-[var(--text)]">{project.name}</p>
                  <p className="text-sm text-[var(--muted)]">{project.blurb}</p>
                  <p className="mt-2 text-xs tracking-wide text-[var(--accent)]">{project.stack}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary !min-h-10 !px-4 !text-sm"
                    >
                      <FaExternalLinkAlt size={11} /> Live
                    </a>
                  ) : null}
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost !min-h-10 !px-4 !text-sm"
                    >
                      <FaGithub size={14} /> GitHub
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

export default Portfolio;
