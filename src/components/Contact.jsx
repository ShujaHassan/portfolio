import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { site } from "../data/site";

function Contact() {
  return (
    <section id="contact" className="section-pad">
      <div className="container-narrow">
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">Let’s build something solid</h2>
          <p className="section-copy mt-4 text-lg">
            Open to full-stack roles, product builds, and systems work across React, Node, PHP, and Oracle/MySQL environments.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="btn btn-primary">
              <FaLinkedinIn /> LinkedIn
            </a>
            <a href={site.links.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <FaGithub /> GitHub
            </a>
          </div>
        </motion.div>

        <div className="mt-16 hairline" />

        <footer className="flex flex-col gap-3 py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>{site.location}</p>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
