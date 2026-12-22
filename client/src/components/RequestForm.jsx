import React, { useState } from "react";
import { Check, ArrowUpRight } from "lucide-react";
import { Room } from "./Room";

export function ContactFields({ values, update, country = true }) {
  return <div className="contact-fields">
    <label>Full name<input autoComplete="name" required pattern=".*\S.*" value={values.fullName} onChange={e => update("fullName", e.target.value)}/></label>
    <label>Email<input autoComplete="email" type="email" required value={values.email} onChange={e => update("email", e.target.value)}/></label>
    <label>Phone · optional<input autoComplete="tel" type="tel" value={values.phone} onChange={e => update("phone", e.target.value)}/></label>
    {country && <label>Country · optional<input autoComplete="country-name" value={values.jurisdiction} onChange={e => update("jurisdiction", e.target.value)}/></label>}
  </div>;
}

export function Preference({ value, update }) {
  return <label>Preferred meeting
    <select value={value} onChange={e => update("preferredConsultation", e.target.value)}>
      {["Video conference", "Phone call", "Geneva salon", "London salon", "New York salon", "Zurich salon", "Hong Kong salon", "Private residence visit"].map(place => <option key={place}>{place}</option>)}
    </select>
  </label>;
}

export default function RequestForm({ title, image, caption, heading, onClose, action, path, payload, children, step = 1, steps = 1, move }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState(null);
  function change(next, form) {
    setError("");
    move(next);
    form.closest("dialog").scrollTop = 0;
    form.focus({ preventScroll:true });
  }
  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    if (step < steps) return change(step + 1, form);
    setError("");
    setPending(true);
    try {
      const res = await fetch(path, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      if (!res.ok || !json.success) setError(json.message || "Please check your details and try again.");
      else {
        setReceipt({ id: json.referenceNumber || json.data?.id });
        form.closest("dialog")?.scrollTo(0, 0);
      }
    } catch {
      setError("We couldn’t confirm your request. Please check your connection.");
    } finally { setPending(false); }
  }
  return (
    <Room label={title} onClose={onClose}>
      <div className="request-spread">
        <figure key={image}>
          <img src={image} alt=""/>
          <figcaption>{caption}</figcaption>
        </figure>
        {receipt ? <div className="receipt" role="status">
          <Check size={36}/><h2>Thank <em>you.</em></h2>
          <p>{title} received.</p>
          {receipt.id && <p>Reference · {receipt.id}</p>}
          <button className="room-action" onClick={onClose}>Return to Aureum</button>
        </div> :
        <form onSubmit={submit} tabIndex={-1} aria-label={title}>
          {steps > 1 && <div className="request-progress">
            <span>Step 0{step} / 0{steps}</span><i style={{ "--progress": step / steps }}/>
          </div>}
          <div key={step} className="request-page">
            <h2 aria-live="polite">{heading}</h2>
            {children}
          </div>
          {error && <p role="alert">{error}</p>}
          <div className="request-actions">
            {step > 1 && <button type="button" className="room-link" disabled={pending} onClick={e => change(step-1, e.currentTarget.form)}>Back</button>}
            <button className="room-action" disabled={pending}>{pending ? "Sending…" : step < steps ? "Continue" : action} <ArrowUpRight size={17}/></button>
          </div>
        </form>}
      </div>
    </Room>
  );
}
