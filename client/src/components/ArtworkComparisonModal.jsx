import React, { useState } from "react";
import { Room } from "./Room";

export default function ArtworkComparisonModal({ artA, artB, onClose, onInquire }) {
  const [mode, setMode] = useState("Gallery");
  const works = [artA, artB];
  const canScale = works.every(work => work.scale);
  const scaled = canScale && mode === "Relative size";
  const maxHeight = scaled ? Math.max(...works.map(work => work.scale.heightCm)) : 1;
  const maxWidth = scaled ? Math.max(...works.map(work => work.scale.widthCm)) : 1;
  const rows = [
    ["Valuation", work => work.valuation],
    ["Availability", work => work.status],
    ["Medium", work => work.medium],
    ["Dimensions", work => work.dimensions],
    ["Provenance", work => [work.provenance?.length && work.provenance.length + " records", work.provenanceSnippet].filter(Boolean).join(" · ")],
    ["Condition", work => work.condition],
    ["Curatorial notes", work => work.curatorialNotes]
  ];
  return (
    <Room label="Artwork comparison" onClose={onClose}>
      <div className="pair">
        <header><h2>Side by <em>side</em></h2>
          {canScale && <div className="room-tabs">{["Gallery", "Relative size"].map(name =>
            <button key={name} aria-pressed={name === mode} onClick={() => setMode(name)}>{name}</button>)}
          </div>}
        </header>
        <div className="pair-grid">
          {works.map(work => (
            <article key={work.id}>
              <figure className={scaled ? "relative-size" : ""}>
                <img src={work.image} alt={work.title} style={{
                  height: scaled ? "min(" + (100 * work.scale.heightCm / maxHeight) + "cqh, " + (100 * work.scale.heightCm / maxWidth) + "cqw)" : "100%",
                  width: scaled ? "min(" + (100 * work.scale.widthCm / maxWidth) + "cqw, " + (100 * work.scale.widthCm / maxHeight) + "cqh)" : "100%"
                }}/>
              </figure>
              <h3>{work.title}</h3><p>{work.artist} · {work.year}</p>
              {work.valuation && <button className="room-link" aria-label={"Enquire about " + work.title} onClick={() => onInquire(work)}>Enquire ↗</button>}
            </article>
          ))}
        </div>
        {scaled && <p className="scale-note">Approximate relative size from catalogue dimensions, excluding frames.</p>}
        {rows.map(([label, read]) => <section key={label}>
          <h4>{label}</h4>
          <div className="pair-grid">{works.map(work => <p key={work.id}>{read(work) || "—"}</p>)}</div>
        </section>)}
      </div>
    </Room>
  );
}
