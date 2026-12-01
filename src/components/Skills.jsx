import React from "react";
import { motion } from "framer-motion";
import { site } from "../data/site";

function Skills() {
  return (
    <section id="skills" className="section-pad border-y border-[var(--line)] bg-[rgba(23,25,22,0.55)]">
      <div className="container-narrow">
        <motion.div
          className="mb-12 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <h2 className="section-title">Skills</h2>
          <p className="section-copy">
            A practical stack for shipping public sites, admin systems, and ERP-facing tools.
          </p>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {site.skills.map((group, index) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <h3 className="display mb-4 text-2xl text-[var(--accent)]">{group.group}</h3>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="border-b border-[var(--line)] pb-3 text-[var(--text)]">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
