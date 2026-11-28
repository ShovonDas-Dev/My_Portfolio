"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// Simple form that opens the email app. No backend and no extra packages.
export default function ContactForm({
  content,
  recipient,
  hasEmail,
  variants,
  viewport,
  hoverVariants,
  tapVariants,
}) {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  // This builds the mailto link with safely encoded text.
  function handleSubmit(event) {
    event.preventDefault();
    const subject = `${content.subjectPrefix} ${name.trim()}`;
    const body = `${message.trim()}\n\n${content.fromLabel} ${senderEmail.trim()}`;
    const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = `mailto:${recipient}?${query}`;
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="contact-card contact-form"
    >
      <div className="contact-field">
        <label htmlFor="contact-name" className="contact-card-label">{content.nameLabel}</label>
        <input id="contact-name" name="name" type="text" required autoComplete="name"
          value={name} onChange={(event) => setName(event.target.value)} className="contact-input" />
      </div>

      <div className="contact-field">
        <label htmlFor="contact-email" className="contact-card-label">{content.emailLabel}</label>
        <input id="contact-email" name="email" type="email" required autoComplete="email"
          value={senderEmail} onChange={(event) => setSenderEmail(event.target.value)} className="contact-input" />
      </div>

      <div className="contact-field">
        <label htmlFor="contact-message" className="contact-card-label">{content.messageLabel}</label>
        <textarea id="contact-message" name="message" rows={5} required
          value={message} onChange={(event) => setMessage(event.target.value)}
          className="contact-input contact-textarea" />
      </div>

      {hasEmail && (
        <div className="contact-send-area">
          <motion.button type="submit" whileHover={hoverVariants} whileTap={tapVariants}
            className="contact-submit">
            {content.submitLabel}
          </motion.button>
          <p className="contact-note">{content.note}</p>
        </div>
      )}
    </motion.form>
  );
}
