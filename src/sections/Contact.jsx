import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <h2 className="subtitle">Get in Touch</h2>
      <p className="text">
        Feel free to reach out via{" "}
        <a href="mailto:you@example.com" className="link">
          email
        </a>{" "}
        or connect on{" "}
        <a href="https://linkedin.com" target="_blank" className="link">
          LinkedIn
        </a>
        .
      </p>
    </section>
  );
}
