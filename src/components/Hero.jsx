import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import profileImg from "../assets/hassan.png";
import { site } from "../data/site";

function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] md:block">
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={profileImg}
            alt=""
            className="h-full w-full object-cover object-[center_15%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg)] via-[rgba(16,17,15,0.72)] to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-[rgba(16,17,15,0.25)]" />
        </motion.div>
      </div>

      <div className="container-narrow relative z-10 flex min-h-[calc(100svh-6rem)] flex-col justify-center pb-12 pt-6">
        <motion.h1
          className="display max-w-[11ch] text-[clamp(3.2rem,7.5vw,5.6rem)] text-[#f5f1e8]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {site.name}
        </motion.h1>

        <motion.p
          className="mt-4 max-w-xl text-lg text-[var(--accent-strong)] md:text-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
        >
          {site.title} · {site.location}
        </motion.p>

        <motion.p
          className="mt-4 max-w-xl text-base leading-relaxed text-[var(--muted)] md:text-[1.05rem]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18 }}
        >
          {site.tagline}
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap items-center gap-3"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.26 }}
        >
          <a href="#work" className="btn btn-primary">
            View selected work
          </a>
          <a href="#contact" className="btn btn-ghost">
            Contact
          </a>
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="ml-1 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <FaGithub size={18} />
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <FaLinkedinIn size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
