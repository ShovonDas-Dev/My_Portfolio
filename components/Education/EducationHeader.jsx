"use client";

import { motion } from "framer-motion";

// Section label, title and subtitle. All copy comes from the data file.
export default function EducationHeader({ content, variants, viewport }) {
  return (
    <motion.header
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      aria-labelledby="education-title"
    >
      <p className="education-label flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        {content.label}
      </p>

      <h2 id="education-title" className="education-heading mt-6">
        {content.title}
      </h2>

      <p className="education-subtitle mt-6 max-w-xl border-l border-line pl-5 sm:pl-6">
        {content.subtitle}
      </p>
    </motion.header>
  );
}
