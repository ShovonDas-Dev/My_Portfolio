// Small footer line under the Contact section.
export default function ContactFooter({ content }) {
  return (
    <footer className="contact-footer">
      <p className="contact-footer-text">{content.footerText}</p>
      <p className="contact-footer-text">{content.builtWith}</p>
    </footer>
  );
}
