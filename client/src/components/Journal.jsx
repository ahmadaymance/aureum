import React, { useState, useEffect } from "react";
import { BookOpen, Clock, ArrowRight, X, Sparkles } from "lucide-react";

export default function Journal({ onOpenConcierge }) {
  const [articles, setArticles] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    fetch("/api/insights")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setArticles(data.data || []);
        }
      })
      .catch((err) => console.warn("Failed fetching insights:", err));
  }, []);

  return (
    <section id="journal">
      <header className="chapter" data-reveal><p className="folio">05 / Journal</p><h2>Field <em>notes</em></h2></header>
      <div className="essays">
        {articles.map((art,i) => (
          <article key={art.id} data-reveal>
            <span>{art.category} · {art.readTime}</span>
            <h3><button onClick={() => setSelectedArticle(art)}>{art.title} <ArrowRight/></button></h3>
            <p>{art.excerpt}</p>
            <small>{art.author} · {art.date}</small>
          </article>
        ))}
      </div>

      {/* Monograph Full Reading Drawer Modal */}
      {selectedArticle && (
        <div className="modal-backdrop" onClick={() => setSelectedArticle(null)}>
          <div className="modal-container" style={{ maxWidth: "780px" }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedArticle(null)}>
              <X size={18} />
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--gold)", marginBottom: "0.5rem" }}>
              <Sparkles size={14} />
              <span style={{ fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "var(--font-ui)" }}>
                {selectedArticle.category} · {selectedArticle.date}
              </span>
            </div>

            <h2 style={{ fontFamily: "var(--font-display)", color: "var(--ivory)", fontSize: "2.2rem", lineHeight: 1.2 }}>
              {selectedArticle.title}
            </h2>
            <p style={{ fontFamily: "var(--font-ui)", color: "var(--champagne)", fontSize: "1rem", margin: "0.5rem 0 1.25rem" }}>
              {selectedArticle.subtitle}
            </p>
            <p style={{ fontFamily: "var(--font-ui)", fontSize: "0.8rem", color: "var(--platinum)", borderBottom: "1px solid rgba(212,175,55,0.2)", paddingBottom: "1rem", marginBottom: "1.5rem" }}>
              By {selectedArticle.author} · {selectedArticle.readTime}
            </p>

            <div style={{ fontFamily: "var(--font-body)", color: "var(--ivory)", fontSize: "1.15rem", lineHeight: "1.8", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <p style={{ fontStyle: "italic", color: "var(--champagne)", borderLeft: "3px solid var(--gold)", paddingLeft: "1.25rem" }}>
                "{selectedArticle.excerpt}"
              </p>
              <p>{selectedArticle.content}</p>
              <p>
                In an era characterized by short-term liquid market shifts, the enduring physical authority of a blue-chip artwork
                acts as both an intellectual refuge and an uncorrelated balance sheet reserve. At Aureum, our curatorial and legal
                partners ensure that every step of acquisition—from non-destructive multi-spectral pigment analysis to tax-domiciled
                FreePort custody—safeguards our patrons' enduring legacy.
              </p>
            </div>

            <div style={{ marginTop: "2.5rem", paddingTop: "1.5rem", borderTop: "1px solid rgba(212,175,55,0.2)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.8rem", color: "var(--platinum)" }}>
                Interested in this advisory topic?
              </span>
              <button
                className="btn-gold"
                style={{ padding: "0.5rem 1.5rem", fontSize: "0.8rem" }}
                onClick={() => {
                  setSelectedArticle(null);
                  onOpenConcierge();
                }}
              >
                Schedule Curatorial Briefing
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

