import React, { useState } from "react";
import { Mail, Check } from "lucide-react";

export default function Footer({ onOpenConcierge, onShowToast }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      onShowToast("Subscribed to the confidential Aureum Curatorial Gazette.");
      setEmail("");
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        {/* Curatorial Dispatch Newsletter Signup */}
        <div className="footer-dispatch">
          <h2>The Private Monograph Briefing</h2>
          <p>
            Receive our quarterly private treaty market retrospective and curatorial essays directly to your inbox.
          </p>

          {subscribed ? (
            <div className="footer-subscribed" role="status">
              <Check size={16} /> Subscribed with discretion.
            </div>
          ) : (
            <form onSubmit={handleSubscribe}>
              <input
                type="email"
                aria-label="Email address"
                required
                placeholder="patron@estate.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
              />
              <button type="submit" className="btn-gold">
                Subscribe
              </button>
            </form>
          )}
        </div>

        <div className="footer-content">
          <a className="footer-logo" href="#hero"><img className="aureum-mark" src="/aureum.svg" alt=""/>AUREUM</a>
          <p className="footer-tagline">Private Art Advisory &amp; Collection Curation</p>
          <div className="footer-rule" aria-hidden="true"></div>
          <div className="footer-locations">
            <a href="#salons">Geneva</a>
            <span className="footer-dot" aria-hidden="true">·</span>
            <a href="#salons">London</a>
            <span className="footer-dot" aria-hidden="true">·</span>
            <a href="#salons">New York</a>
            <span className="footer-dot" aria-hidden="true">·</span>
            <a href="#salons">Hong Kong</a>
            <span className="footer-dot" aria-hidden="true">·</span>
            <a href="#salons">Zurich</a>
          </div>
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Aureum Advisory SA. All rights reserved. Registered Geneva FreePort Partner.
          </p>
        </div>
      </div>
    </footer>
  );
}

