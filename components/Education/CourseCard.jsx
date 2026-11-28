"use client";

import { motion } from "framer-motion";

// One course entry: timeline node plus a card with provider and tech chips.
export default function CourseCard({ item, variants, hoverVariants }) {
  return (
    <motion.li
      variants={variants}
      whileHover={hoverVariants}
      className="education-item"
    >
      <span aria-hidden="true" className="education-node" />

      <article className="education-card">
        <div className="education-card-top">
          <p className="education-period">{item.period}</p>
          <span className="education-status">{item.status}</span>
        </div>

        <h4 className="education-card-title mt-3">{item.course}</h4>
        <p className="education-card-meta mt-2">{item.provider}</p>

        {item.tech?.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {item.tech.map((technology) => (
              <li key={technology} className="education-chip">
                {technology}
              </li>
            ))}
          </ul>
        )}
      </article>
    </motion.li>
  );
}
