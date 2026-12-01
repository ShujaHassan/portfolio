import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";
import { site } from "../data/site";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-[var(--line)] bg-[rgba(16,17,15,0.88)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container-narrow flex items-center justify-between py-4">
        <a href="#home" className="display text-2xl tracking-tight text-[var(--text)]">
          {site.name}
        </a>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-[var(--accent)] md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {site.nav.map((item) => (
            <Link
              key={item}
              to={item.toLowerCase()}
              smooth
              duration={650}
              offset={-72}
              className="cursor-pointer text-sm text-[var(--muted)] transition-colors hover:text-[var(--text)]"
            >
              {item}
            </Link>
          ))}
          <a href={site.links.github} target="_blank" rel="noreferrer" className="btn btn-ghost !min-h-10 !px-4 !text-sm">
            GitHub
          </a>
        </nav>
      </div>

      {menuOpen && (
        <div className="border-t border-[var(--line)] bg-[var(--bg-elevated)] md:hidden">
          <ul className="container-narrow flex flex-col gap-1 py-4">
            {site.nav.map((item) => (
              <li key={item}>
                <Link
                  to={item.toLowerCase()}
                  smooth
                  duration={650}
                  offset={-72}
                  className="block cursor-pointer rounded-lg px-3 py-3 text-[var(--text)]"
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </Link>
              </li>
            ))}
            <li className="px-3 pt-2">
              <a href={site.links.github} target="_blank" rel="noreferrer" className="btn btn-primary w-full">
                GitHub
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;
