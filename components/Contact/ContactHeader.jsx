"use client";

import { motion } from "framer-motion";

// Label, headline, subtitle and the availability badge.
export default function ContactHeader({
  content,
  variants,
  itemVariants,
  viewport,
  pulseAnimation,
}) {
  return (
    <motion.header
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      aria-labelledby="contact-title"
    >
      <motion.p
        variants={itemVariants}
        className="contact-label flex items-center gap-3"
      >
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        {content.label}
      </motion.p>

      <motion.h2 id="contact-title" variants={itemVariants} className="contact-heading mt-6">
        {content.headline}{" "}
        <span className="contact-highlight">{content.highlightedWord}</span>
      </motion.h2>

      <motion.p variants={itemVariants} className="contact-subtitle mt-6 max-w-xl">
        {content.subtitle}
      </motion.p>

      <motion.div variants={itemVariants} className="contact-badge mt-8">
        <motion.span
          aria-hidden="true"
          className="contact-dot"
          animate={pulseAnimation?.animate}
          transition={pulseAnimation?.transition}
        />
        {content.availability}
      </motion.div>
    </motion.header>
  );
}
