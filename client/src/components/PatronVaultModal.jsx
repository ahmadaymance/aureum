import React, { useEffect, useRef, useState } from "react";
import { Entrance, Facts, Room } from "./Room";

const images = { "vault-1": "elysian", "vault-2": "aurelius", "vault-3": "silence" };

export default function PatronVaultModal({ onClose }) {
  const [vault, setVault] = useState(null);
  const [index, setIndex] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function login(credentials) {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/vault/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials)
      });
      const data = await res.json();
      if (data.success) setVault(data.vault);
      else setError(data.message || "Check your email and passkey.");
    } catch {
      setError("The vault could not be reached. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Print the selected record outside the browser's modal top layer.
  const register = useRef(null);
  useEffect(() => {
    let copy;
    function beforePrint() {
      if (!register.current || copy) return;
      copy = register.current.cloneNode(true);
      copy.classList.add("room", "print-record");
      document.body.append(copy);
    }
    function afterPrint() {
      copy?.remove();
      copy = null;
    }
    window.addEventListener("beforeprint", beforePrint);
    window.addEventListener("afterprint", afterPrint);
    return () => {
      afterPrint();
      window.removeEventListener("beforeprint", beforePrint);
      window.removeEventListener("afterprint", afterPrint);
    };
  }, []);

  const patron = vault?.patron;
  const item = vault?.acquisitions[index];
  return (
    <Room label="Patron vault" onClose={onClose}>
      {!vault ? (
        <Entrance image="/images/study.png" title="Patron" accent="vault">
          <p>Review your acquisitions, appraisals and conservation records.</p>
          <form onSubmit={e => { e.preventDefault(); login(Object.fromEntries(new FormData(e.currentTarget))); }}>
            <label>Email<input type="email" name="email" required autoComplete="username"/></label>
            <label>Passkey<input type="password" name="password" required autoComplete="current-password"/></label>
            {error && <p role="alert">{error}</p>}
            <button className="room-action" disabled={loading}>{loading ? "Opening…" : "Enter vault ↗"}</button>
          </form>
          <button className="room-link" disabled={loading} onClick={() => login({email:"patron@aureum.art",password:"legacy2024"})}>Explore the demo vault</button>
        </Entrance>
      ) : (
        <div ref={register} className="register">
          <header>
            <p className="folio">{patron.memberTier} · {patron.accountNumber}</p>
            <button className="room-link" onClick={() => { setVault(null); setIndex(0); }}>Sign out</button>
          </header>
          <h2>{patron.name}</h2>
          <p>Advisor · {patron.liaison} · Appraised {patron.lastAppraisalDate}</p>
          <div className="register-stats">
            <div>Portfolio value<strong>{patron.totalPortfolioValue}</strong></div>
            <div>Appreciation<strong>{patron.annualAppreciation}</strong></div>
            <div>Holdings<strong>{vault.acquisitions.length}</strong></div>
          </div>
          <div className="register-body">
            <nav aria-label="Acquisitions">
              {vault.acquisitions.map((work,i) => (
                <button key={work.id} aria-pressed={index === i} onClick={() => setIndex(i)}>
                  <img src={"/images/art-" + images[work.id] + ".jpg"} alt=""/>
                  <span>{work.title}<small>{work.artist} · {work.year}</small></span>
                </button>
              ))}
            </nav>
            {item && <article key={item.id} aria-live="polite">
              <img src={"/images/art-" + images[item.id] + ".jpg"} alt={item.title}/>
              <div>
                <h3>{item.title}</h3>
                <p>{item.medium}</p>
                <Facts rows={[
                  ["Acquired " + item.acquisitionYear, item.acquisitionPrice],
                  ["Appraisal", item.currentAppraisal], ["Appreciation", item.appreciation],
                  ["Location", item.location], ["Condition", item.conservationStatus],
                  ["Insurance", item.insuranceCert], ["Underwriter", "Lloyd’s Syndicate #4401"]
                ]}/>
                <button className="room-link" onClick={() => window.print()}>Print record / Save PDF ↗</button>
              </div>
            </article>}
          </div>
        </div>
      )}
    </Room>
  );
}
