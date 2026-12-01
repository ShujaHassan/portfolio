import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setVisible(window.scrollY > 360);
    toggleVisibility();
    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] text-[var(--accent)] shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition hover:border-[var(--accent)]"
      aria-label="Scroll to top"
    >
      <FaArrowUp size={14} />
    </button>
  );
}

export default ScrollToTop;
