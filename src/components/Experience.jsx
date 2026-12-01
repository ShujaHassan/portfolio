import React from "react";
import { motion } from "framer-motion";
import { site } from "../data/site";

function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="container-narrow">
        <motion.div
          className="mb-14 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <h2 className="section-title">Experience</h2>
          <p className="section-copy">Roles across product delivery, cultural platforms, logistics, and agency work.</p>
        </motion.div>

        <div className="space-y-0">
          {site.experience.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${exp.period}`}
              className="grid gap-4 border-t border-[var(--line)] py-10 md:grid-cols-[220px_1fr] md:gap-10"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
            >
              <div>
                <p className="text-sm tracking-wide text-[var(--accent)]">{exp.period}</p>
                <h3 className="display mt-2 text-3xl leading-tight text-[var(--text)]">{exp.role}</h3>
                <p className="mt-2 text-[var(--muted)]">{exp.company}</p>
              </div>
              <ul className="space-y-3 text-[var(--muted)]">
                {exp.points.map((point) => (
                  <li key={point} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-[var(--accent)]">
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
