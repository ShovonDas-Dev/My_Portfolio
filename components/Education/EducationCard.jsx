"use client";

import { motion } from "framer-motion";

// One degree entry: timeline node plus a card with period, status and result.
export default function EducationCard({
  item,
  variants,
  hoverVariants,
  pulseAnimation,
}) {
  return (
    <motion.li
      variants={variants}
      whileHover={hoverVariants}
      className="education-item"
    >
      <motion.span
        aria-hidden="true"
        className="education-node"
        animate={pulseAnimation?.animate}
        transition={pulseAnimation?.transition}
      />

      <article className="education-card">
        <div className="education-card-top">
          <p className="education-period">{item.period}</p>
          <span className="education-status">{item.status}</span>
        </div>

        <h4 className="education-card-title mt-3">{item.degree}</h4>
        <p className="education-card-meta mt-2">{item.institution}</p>

        {item.result && (
          <p className="education-badge mt-4 inline-block">{item.result}</p>
        )}
      </article>
    </motion.li>
  );
}
