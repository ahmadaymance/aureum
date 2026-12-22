import React, { useLayoutEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

export function Room({ label, onClose, children }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog className="room" ref={ref} aria-label={label}
      onCancel={e => { e.preventDefault(); onClose(); }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="room-sheet">
        <header className="room-bar">
          <strong><img className="aureum-mark" src="/aureum.svg" alt=""/>AUREUM</strong><span>{label}</span>
          <button aria-label={"Close " + label} onClick={onClose}><X size={20}/></button>
        </header>
        {children}
      </div>
    </dialog>
  );
}

export function Entrance({ image, title, accent, children }) {
  return (
    <div className="room-spread entrance">
      <figure><img src={image} alt=""/></figure>
      <div className="room-copy">
        <p className="folio">Private access</p>
        <h2>{title} <em>{accent}</em></h2>
        {children}
      </div>
    </div>
  );
}

export function ArtworkStage({ work, children }) {
  return (
    <div className="room-spread">
      <figure className="work-stage" key={work.id}>
        <img src={work.image} alt={work.title}/>
      </figure>
      <div className="room-copy">{children}</div>
    </div>
  );
}

export function Pager({ index, count, select }) {
  return (
    <div className="room-pager">
      <button aria-label="Previous work" onClick={() => select((index + count - 1) % count)}><ArrowLeft size={18}/></button>
      <span aria-live="polite">0{index+1} / 0{count}</span>
      <button aria-label="Next work" onClick={() => select((index + 1) % count)}><ArrowRight size={18}/></button>
    </div>
  );
}

export function Facts({ rows }) {
  return <dl className="room-facts">{rows.map(([name,value]) =>
    <div key={name}><dt>{name}</dt><dd>{value}</dd></div>
  )}</dl>;
}
