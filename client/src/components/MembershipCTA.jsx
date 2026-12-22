import React from "react";

export default function MembershipCTA({ onOpenConcierge }) {
  return (
    <section id="membership">
      <div data-reveal>
        <p className="folio">Private membership</p>
        <h2>Start a <em>conversation.</em></h2>
        <button onClick={onOpenConcierge} className="btn-gold" id="apply-btn">Apply for membership ↗</button>
      </div>
    </section>
  );
}
