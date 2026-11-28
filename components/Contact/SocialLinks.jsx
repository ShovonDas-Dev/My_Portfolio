"use client";

import { motion } from "framer-motion";

// Small inline SVG icon for each known social, with a link fallback.
function SocialIcon({ name }) {
  const common = {
    "aria-hidden": true, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round",
    strokeLinejoin: "round", className: "contact-social-icon",
  };

  if (name === "linkedin") {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 10v7M8 6.5v.01M12.5 17v-4a2.5 2.5 0 0 1 5 0v4" />
      </svg>
    );
  }

  if (name === "github") {
    return (
      <svg {...common}>
        <path d="M9 19c-4 1.5-4-2.5-6-3m12 5v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.5 6.4-7A5.4 5.4 0 0 0 19 3.8 5 5 0 0 0 18.9 0S17.7-.4 15 1.5a13.4 13.4 0 0 0-7 0C5.3-.4 4.1 0 4.1 0A5 5 0 0 0 4 3.8a5.4 5.4 0 0 0-1.5 3.7c0 5.5 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.8 1.7" />
      <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.8-1.7" />
    </svg>
  );
}

// Two social cards. Links with no URL are skipped entirely.
export default function SocialLinks({ links, arrow, variants, viewport, hoverVariants, tapVariants }) {
  const visibleLinks = links.filter((link) => link.href);

  if (visibleLinks.length === 0) return null;

  return (
    <motion.div variants={variants} initial="hidden" whileInView="visible"
      viewport={viewport} className="contact-socials">
      {visibleLinks.map((link) => (
        <motion.a
          key={link.id}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={hoverVariants}
          whileTap={tapVariants}
          className="contact-social-card"
        >
          <SocialIcon name={link.icon} />
          <span className="contact-social-name">{link.name}</span>
          <span aria-hidden="true" className="contact-social-arrow">{arrow}</span>
        </motion.a>
      ))}
    </motion.div>
  );
}
