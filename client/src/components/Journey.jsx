import React from "react";

export default function Journey({ onOpenConcierge }) {
  const steps = [
    {
      num: "I",
      title: "Discovery & Intake",
      desc: "A strictly confidential consultation exploring your aesthetic affinities, existing collection holdings, and long-term patron vision."
    },
    {
      num: "II",
      title: "Strategic Formulation",
      desc: "Formulation of a bespoke acquisition roadmap, encompassing market intelligence, target masterworks, budget allocations, and tax-efficient structures."
    },
    {
      num: "III",
      title: "Discreet Acquisition",
      desc: "Sourcing through private trusts, estates, and primary channels with forensic physical inspection, condition logging, and unyielding price negotiation."
    },
    {
      num: "IV",
      title: "Stewardship & Legacy",
      desc: "White-glove climate transport, architectural installation, conservation monitoring, museum loan representation, and multi-generational succession planning."
    }
  ];

  return (
    <section id="journey">
      <header>
        <p className="folio">06 / Process</p>
        <h2>Working<br/><em>together</em></h2>
        <button className="btn-gold" onClick={onOpenConcierge}>Meet an advisor ↗</button>
      </header>
      <div>{steps.map(step => (
        <article key={step.num} data-reveal>
          <span>{step.num}</span><h3>{step.title}</h3><p>{step.desc}</p>
        </article>
      ))}</div>
    </section>
  );
}
