"use client";

import { motion } from "framer-motion";

// Inline icon: graduation cap for Education, code brackets for Courses.
function ColumnIcon({ name }) {
  if (name === "graduation") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5"
      >
        <path d="m2 9 10-4 10 4-10 4-10-4Z" />
        <path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
        <path d="M22 9v6" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      <path d="m9 7-5 5 5 5" />
      <path d="m15 7 5 5-5 5" />
      <path d="m13 5-2 14" />
    </svg>
  );
}

// One column heading: icon box, title and short subtitle.
export default function ColumnHeader({ column, variants }) {
  return (
    <motion.div variants={variants} className="flex items-start gap-3">
      <span className="education-icon-box">
        <ColumnIcon name={column.icon} />
      </span>
      <div>
        <h3 className="education-column-title">{column.title}</h3>
        <p className="education-column-subtitle mt-1">{column.subtitle}</p>
      </div>
    </motion.div>
  );
}
