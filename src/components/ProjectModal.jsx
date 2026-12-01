import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { FaTimes, FaExternalLinkAlt, FaGithub } from "react-icons/fa";

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.name}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-[var(--line)] bg-[var(--bg-elevated)] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img src={project.image} alt={project.name} className="h-56 w-full object-cover sm:h-72" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-[var(--text)]"
            aria-label="Close project details"
          >
            <FaTimes />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <h3 className="display text-3xl text-[var(--text)]">{project.name}</h3>
          <p className="mt-4 text-[var(--muted)]">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--line)] px-3 py-1 text-xs tracking-wide text-[var(--accent-strong)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            {project.live ? (
              <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary">
                <FaExternalLinkAlt size={13} /> Live site
              </a>
            ) : null}
            {project.github ? (
              <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <FaGithub size={15} /> GitHub
              </a>
            ) : null}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default ProjectModal;
