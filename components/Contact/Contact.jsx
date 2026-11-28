"use client";

import { useEffect } from "react";
import { contactData } from "@/data/contactData";
import { animations, viewportOnce } from "./animations";
import ContactHeader from "./ContactHeader";
import EmailCard from "./EmailCard";
import SocialLinks from "./SocialLinks";
import ContactForm from "./ContactForm";
import ContactFooter from "./ContactFooter";

// Final section: contact details, social cards and a mailto form.
export default function Contact() {

  const motionStyles =  animations;
  const hasEmail = Boolean(contactData.email?.trim());

  // Console-only hint for the developer. Nothing extra appears on the page.
  useEffect(() => {
    if (!hasEmail) {
      console.info(
        "Add your email in data/contactData.js to enable the Contact email card and send button.",
      );
    }
  }, [hasEmail]);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-anchor relative overflow-hidden bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="contact-glow" />
      <div aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />

      <div className="container-page">
        <ContactHeader content={contactData} variants={motionStyles.header}
          itemVariants={motionStyles.item} viewport={viewportOnce}
          pulseAnimation={motionStyles.pulse} />

        <div className="contact-grid">
          <div className="contact-left">
            <EmailCard email={contactData.email} content={contactData}
              variants={motionStyles.card} viewport={viewportOnce} />
            <SocialLinks links={contactData.socialLinks} arrow={contactData.socialArrow}
              variants={motionStyles.card} viewport={viewportOnce}
              hoverVariants={motionStyles.cardHover} tapVariants={motionStyles.cardTap} />
          </div>

          <ContactForm content={contactData.form} recipient={contactData.email}
            hasEmail={hasEmail} variants={motionStyles.card} viewport={viewportOnce}
            hoverVariants={motionStyles.cardHover} tapVariants={motionStyles.cardTap} />
        </div>

        <ContactFooter content={contactData} />
      </div>
    </section>
  );
}
