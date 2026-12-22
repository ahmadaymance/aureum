import React, { useState } from "react";
import { Sparkles, ChevronRight, X } from "lucide-react";

export default function Services({ onOpenConcierge }) {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: "acquisition",
      title: "Acquisition Strategy",
      subtitle: "Off-Market Sourcing & Private Treaty",
      desc: "Discreet sourcing and expert negotiation for significant works across global secondary markets, premier auction houses, and private family trusts.",
      details: [
        "Direct access to off-market estates and confidential blue-chip inventory",
        "Forensic price benchmarking and compound valuation modeling",
        "Discreet negotiation avoiding public auction fever and markups",
        "Physical inspection, condition assessment, and authentic certification"
      ]
    },
    {
      id: "curation",
      title: "Collection Design",
      subtitle: "Curatorial Narrative & Space Integration",
      desc: "Crafting cohesive collections with scholarly depth — each piece curated to harmonize with architectural surroundings and elevate the whole.",
      details: [
        "Long-term collection master planning across movements and mediums",
        "Spatial harmonisation with premier residential & private yacht architecture",
        "Museum loan coordination and monographic publication support",
        "Comprehensive digital archive and condition logging"
      ]
    },
    {
      id: "access",
      title: "Cultural Access",
      subtitle: "Private Salons & Curatorial Networks",
      desc: "Privileged entry to private artist ateliers, premier international art fairs (Basel, Frieze, TEFAF VIP), and exclusive curatorial gatherings reserved for patrons.",
      details: [
        "First-look invitations to international museum director previews",
        "Bespoke private dinners with leading contemporary masters and curators",
        "White-glove fair navigation with dedicated senior art advisor accompaniment",
        "Private vault viewings in Geneva, London, and New York FreePorts"
      ]
    }
  ];

  return (
    <section id="services" className="services">

      <div className="practice">
        <figure data-reveal><img loading="lazy" src="/images/study.png" alt="Examining a gilt frame" /></figure>
        <div>
          <p className="folio">02 / Expertise</p>
          <h2 data-reveal>Our <em>practice</em></h2>
          {services.map((svc, i) => (
            <button key={svc.id} data-reveal onClick={() => setSelectedService(svc)}>
              <small>0{i+1}</small><span>{svc.title}<small>{svc.subtitle}</small></span><ChevronRight/>
            </button>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="modal-backdrop" onClick={() => setSelectedService(null)}>
          <div className="modal-container" style={{ maxWidth: "600px" }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedService(null)}>
              <X size={18} />
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--gold)", marginBottom: "0.5rem" }}>
              <Sparkles size={16} />
              <span style={{ fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "var(--font-ui)" }}>
                Curatorial Pillar
              </span>
            </div>
            <h2 style={{ fontFamily: "var(--font-display)", color: "var(--ivory)", fontSize: "1.8rem" }}>
              {selectedService.title}
            </h2>
            <div className="gold-rule" style={{ margin: "1rem 0" }}></div>
            <p style={{ fontFamily: "var(--font-body)", color: "var(--champagne)", fontSize: "1.1rem", lineHeight: "1.7", marginBottom: "1.5rem" }}>
              {selectedService.desc}
            </p>

            <h4 style={{ fontFamily: "var(--font-ui)", fontSize: "0.8rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.75rem" }}>
              Bespoke Advisory Deliverables:
            </h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {selectedService.details.map((item, i) => (
                <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", fontFamily: "var(--font-ui)", fontSize: "0.85rem", color: "var(--ivory)" }}>
                  <span style={{ color: "var(--gold)", fontSize: "1rem", lineHeight: 1 }}>◆</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid rgba(212,175,55,0.2)", display: "flex", justifyContent: "flex-end" }}>
              <button
                className="btn-gold"
                onClick={() => {
                  setSelectedService(null);
                  onOpenConcierge(selectedService.title);
                }}
              >
                Inquire on this Service
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

