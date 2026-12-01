import React from "react";
import { motion } from "framer-motion";
import { site } from "../data/site";

function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-narrow grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">About</h2>
          <p className="section-copy">{site.summary}</p>
        </motion.div>

        <motion.div
          className="space-y-6 border-t border-[var(--line)] pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-2"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {site.about.map((para) => (
            <p key={para.slice(0, 24)} className="text-[1.05rem] leading-relaxed text-[var(--muted)]">
              {para}
            </p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default About;
