import React, { useState } from "react";
import { Room, Entrance, ArtworkStage, Pager } from "./Room";

export default function PrivateViewingRoom({ isOpen, onClose, onSelectArtwork, onInquire }) {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [pvrArtworks, setPvrArtworks] = useState([]);

  const [index, setIndex] = useState(0);
  if (!isOpen) return null;

  const handleUnlock = async (e) => {
    e.preventDefault();
    if (!passcode.trim()) {
      setError("Please provide your confidential access passcode.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const res = await fetch("/api/pvr/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode: passcode.trim() })
      });
      const data = await res.json();

      if (data.success) {
        setUnlocked(true);
        setPvrArtworks(data.data || []);
      } else {
        setError(data.message || "Invalid or revoked access token.");
      }
    } catch (err) {
      setError("Network or server connection failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoFill = () => {
    setPasscode("AUREUM-VIP");
    setError("");
  };

  const art = pvrArtworks[index];
  return (
    <Room label="Private viewing room" onClose={onClose}>
      {!unlocked ? (
        <Entrance image="/images/salon.png" title="Private" accent="viewing room">
          <p>Enter your invitation code to view the private selection.</p>
          <form onSubmit={handleUnlock}>
            <label>Invitation code
              <input value={passcode} onChange={e => setPasscode(e.target.value)} required autoComplete="off" placeholder="Enter passcode"/>
            </label>
            {error && <p role="alert">{error}</p>}
            <button className="room-action" disabled={loading}>{loading ? "Opening…" : "Enter viewing room ↗"}</button>
          </form>
          <button className="room-link" onClick={handleDemoFill}>Use demo passcode</button>
        </Entrance>
      ) : art ? (
        <ArtworkStage work={art}>
          <Pager index={index} count={pvrArtworks.length} select={setIndex}/>
          <div key={art.id} className="work-caption" aria-live="polite">
            <p className="folio">{art.artist} · {art.year}</p>
            <h2>{art.title}</h2>
            <p>{art.medium} · {art.dimensions}</p>
            <p>{art.provenanceSnippet}</p>
            <h3>{art.valuation}</h3>
          </div>
          <button className="room-action" onClick={() => onSelectArtwork(art)}>Explore artwork ↗</button>
          <button className="room-link" onClick={() => onInquire(art)}>Enquire privately</button>
        </ArtworkStage>
      ) : <p className="room-copy">No works are currently on view.</p>}
    </Room>
  );
}
