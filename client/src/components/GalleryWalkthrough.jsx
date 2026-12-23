import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, List, X } from "lucide-react";
import "../walkthrough.css";

const rooms = [
  { id: "geometry", name: "Geometry and Light" },
  { id: "material", name: "Form and Material" },
  { id: "afterlight", name: "Afterlight" },
];

const materialCategories = new Set(["sculptural", "blue-chip"]);

export default function GalleryWalkthrough({ onClose, onSelectArtwork }) {
  const dialogRef = useRef(null);
  const [artworks, setArtworks] = useState(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [roomIndex, setRoomIndex] = useState(0);
  const [station, setStation] = useState(0);
  const room = rooms[roomIndex];
  const works = artworks?.filter(work => {
    if (work.category === "digital-study") return room.id === "afterlight";
    return room.id === (materialCategories.has(work.category) ? "material" : "geometry");
  });
  const selected = works?.[station];

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  useEffect(() => {
    const request = new AbortController();
    fetch("/api/artworks", { signal: request.signal })
      .then(response => {
        if (!response.ok) throw new Error("Gallery request failed");
        return response.json();
      })
      .then(result => {
        if (!request.signal.aborted) setArtworks(result.data || []);
      })
      .catch(() => {
        if (!request.signal.aborted) setLoadFailed(true);
      });
    return () => request.abort();
  }, []);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (dialog.contains(document.activeElement) && document.activeElement.matches(".walk-work")) {
      dialog.querySelector('.walk-work[tabindex="0"]')?.focus({ preventScroll: true });
    }
  }, [station]);

  const move = (direction) => {
    if (!selected) return;
    setStation(current => Math.max(0, Math.min(works.length - 1, current + direction)));
  };

  const changeRoom = (direction) => {
    const nextRoom = roomIndex + direction;
    if (!rooms[nextRoom]) return;
    setRoomIndex(nextRoom);
    setStation(0);
  };

  const handleKey = (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  };

  const showList = () => {
    onClose();
    requestAnimationFrame(() => document.getElementById("collection-title")?.focus({ preventScroll: true }));
  };

  return (
    <dialog
      ref={dialogRef}
      className="walkthrough"
      aria-labelledby="walkthrough-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onKeyDown={handleKey}
    >
      <header className="walk-header">
        <div>
          <img src="/aureum.svg" alt="" />
          <div>
            <h2 id="walkthrough-title">The Aureum Gallery</h2>
            <p className="walk-room-name" role="status">Room {roomIndex + 1} of {rooms.length} · {room.name}</p>
          </div>
        </div>
        <div>
          <a href="#collection" onClick={showList}><List size={18} aria-hidden="true" /> List view</a>
          <button onClick={onClose} aria-label="Exit gallery"><X size={20} aria-hidden="true" /></button>
        </div>
      </header>

      <div key={room.id} className="walk-stage" data-room={room.id}>
        <div className="walk-world" style={{ "--station": station, "--works": works?.length || 0 }}>
          <div className="walk-floor" aria-hidden="true" />
          <div className="walk-ceiling" aria-hidden="true" />
          <div className="walk-return walk-return--start" aria-hidden="true" />
          <div className="walk-return walk-return--end" aria-hidden="true" />
          <div className="walk-bay walk-bay--empty" style={{ "--bay-index": 0 }} aria-hidden="true" />
          {works?.map((work, index) => (
            <div className="walk-bay" key={work.id} style={{ "--bay-index": index + 1 }}>
              <button
                className="walk-work"
                tabIndex={index === station ? 0 : -1}
                aria-label={`View dossier for ${work.title}`}
                onClick={() => { setStation(index); onSelectArtwork(work); }}
              >
                <img src={work.image} alt="" />
                <span className="walk-label">{work.title}<small>{work.artist}</small></span>
              </button>
            </div>
          ))}
          <div className="walk-bay walk-bay--empty" style={{ "--bay-index": (works?.length || 0) + 1 }} aria-hidden="true" />
        </div>
        {!selected && (
          <p className="walk-message" role="status">
            {loadFailed ? "The gallery couldn’t load. You can still open List view." :
              artworks ? "There are no works on view." : "Preparing the gallery…"}
          </p>
        )}
      </div>

      <footer className="walk-footer">
        {selected && (
          <>
            <div className="walk-caption" aria-live="polite" aria-atomic="true">
              <button onClick={() => onSelectArtwork(selected)} aria-label={`Open dossier for ${selected.title}`}>
                {selected.title} <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <p>{selected.artist}, {selected.year}</p>
            </div>
            <nav className="walk-navigation" aria-label="Artwork navigation">
              <button aria-label="Previous work" aria-disabled={station === 0} onClick={() => move(-1)}>
                <ArrowLeft size={21} aria-hidden="true" />
              </button>
              <span>{station + 1} / {works.length}</span>
              <button aria-label="Next work" aria-disabled={station === works.length - 1} onClick={() => move(1)}>
                <ArrowRight size={21} aria-hidden="true" />
              </button>
            </nav>
          </>
        )}
        <nav className="walk-room-navigation" aria-label="Room navigation">
          <button aria-disabled={roomIndex === 0} onClick={() => changeRoom(-1)}>
            <ArrowLeft size={18} aria-hidden="true" /> Previous room
          </button>
          <button aria-disabled={roomIndex === rooms.length - 1} onClick={() => changeRoom(1)}>
            Next room <ArrowRight size={18} aria-hidden="true" />
          </button>
        </nav>
      </footer>
    </dialog>
  );
}
