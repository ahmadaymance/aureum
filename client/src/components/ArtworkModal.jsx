import React, { useRef, useState } from "react";
import { ZoomIn, ZoomOut } from "lucide-react";
import { Room, Facts } from "./Room";

const walls = { Obsidian: "#292723", Navy: "#22344a", Limestone: "#b4a58f" };

export default function ArtworkModal({ artwork: art, onClose, onInquire }) {
  const [mode, setMode] = useState("Artwork");
  const [zoom, setZoom] = useState(false);
  const [wall, setWall] = useState("Obsidian");
  const [panel, setPanel] = useState("Overview");
  const sculpture = art.id === "art-solstice";

  const drag = useRef(null);
  function pan(event) {
    if (!zoom) return;
    if (drag.current && Math.hypot(event.clientX - drag.current.x, event.clientY - drag.current.y) > 6) drag.current.moved = true;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    event.currentTarget.style.setProperty("--origin", x * 100 + "% " + y * 100 + "%");
  }

  return (
    <Room label="Artwork details" onClose={onClose}>
      <div className="room-spread dossier">
        <div className="inspection">
          {art.scale && <div className="room-tabs">
            {["Artwork", "In situ"].map(tab =>
              <button key={tab} aria-pressed={mode === tab} onClick={() => { setZoom(false); setMode(tab); }}>{tab}</button>
            )}
          </div>}
          {mode === "Artwork" ? (
            <button className="loupe" aria-label={zoom ? "Zoom out" : "Zoom in"} aria-pressed={zoom}
              onPointerDown={e => { drag.current = { x: e.clientX, y: e.clientY }; }}
              onPointerMove={pan} onClick={e => {
                if (e.detail && drag.current?.moved) return;
                e.currentTarget.style.setProperty("--origin", "50% 50%");
                setZoom(!zoom);
              }}>
              <img draggable={false} src={art.image} alt={art.title}/>
              <span>{zoom ? <ZoomOut/> : <ZoomIn/>}</span>
            </button>
          ) : (
            <div className="wall-preview" style={{backgroundColor: walls[wall]}}>
              <img className={sculpture ? "sculpture" : ""} src={art.image} alt={art.title}
                style={{height: Math.min(72, (art.scale?.heightCm || 150) / 3.6) + "%"}}/>
              {!sculpture && <div className="bench"/>}
            </div>
          )}
          {mode === "Artwork" ? <small>{zoom ? "Move or drag to inspect · Tap to reset" : "Select the image to see the surface in detail"}</small> :
            <div className="room-tabs">{Object.keys(walls).map(name =>
              <button key={name} aria-pressed={wall === name} onClick={() => setWall(name)}>{name}</button>
            )}</div>}
        </div>
        <div className="room-copy">
          <p className="folio">{art.status}</p>
          <h2>{art.title}</h2>
          <h3>{art.artist} · {art.year}</h3>
          <div className="room-tabs">
            {["Overview", "Provenance", ...(art.condition ? ["Condition"] : [])].map(name =>
              <button key={name} aria-pressed={panel === name} onClick={() => setPanel(name)}>{name}</button>
            )}
          </div>
          <div key={panel} className="record-page">
            {panel === "Overview" && <>
              <p>{art.curatorialNotes}</p>
              <Facts rows={[
                ["Medium", art.medium],
                ["Dimensions", art.dimensions],
                ...(art.scale ? [["Framed", art.framedDimensions || "Museum standard"]] : []),
                ["Category", art.category === "digital-study" ? "Digital study" : art.category],
              ]}/>
            </>}
            {panel === "Provenance" && (art.provenance?.length ?
              art.provenance.map((node,i) => <section key={i}>
                <small>{node.year}</small><h4>{node.event}</h4><p>{node.notes}</p>
              </section>) : <p>{art.provenanceSnippet}</p>)}
            {panel === "Condition" && <><h4>Condition report</h4><p>{art.condition}</p><h4>Authentication</h4><p>{art.certificate}</p></>}
          </div>
          {art.valuation && <>
            <h3>{art.valuation}</h3>
            <button className="room-action" onClick={() => onInquire(art)}>Enquire about this work ↗</button>
          </>}
        </div>
      </div>
    </Room>
  );
}
