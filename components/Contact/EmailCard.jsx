"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// Big email card. It renders nothing when no email has been added.
export default function EmailCard({ email, content, variants, viewport }) {
  const [isCopied, setIsCopied] = useState(false);

  // An empty email means this card must be hidden completely.
  if (!email) return null;

  // Copy fails in some browsers or on non-secure pages; ignore that quietly.
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), 2000);
    } catch {
      // Keep the button unchanged if copying is not available.
    }
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="contact-card"
    >
      <p className="contact-card-label">{content.emailLabel}</p>
      <p className="contact-email mt-3">{email}</p>

      <button type="button" onClick={copyEmail} className="contact-copy mt-5">
        {isCopied ? content.copiedLabel : content.copyLabel}
      </button>
    </motion.div>
  );
}
