import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";

const works = [
  ["nocturne", "Nocturne in Sapphire", "Julian Saint-Claire"],
  ["aurelius", "Aurelius", "Helena Rostova"],
  ["convergence", "Convergence", "Émile Vaneau"],
];

export default function Hero({ onOpenConcierge, onOpenGallery }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(document.getElementById("hero"));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => setPlaying(false);
    motion.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stop);
    };
  }, []);
  useEffect(() => {
    if (!playing || !visible) return;
    const timer = setInterval(() => setActive(i => (i + 1) % works.length), 5500);
    return () => clearInterval(timer);
  }, [playing, visible]);
  const step = delta => {
    setPlaying(false);
    setActive(i => (i + delta + works.length) % works.length);
  };
  const [slug, title, artist] = works[active];

  return (
    <section id="hero" className="exhibition" aria-label="Featured works">
      <div className="canvas-wall">
        {works.map(([id], index) => (
          <img key={id} src={`/images/art-${id}.jpg`} alt=""
            fetchPriority={index === 0 ? "high" : "low"}
            className={id === slug ? "on-view" : ""} />
        ))}
      </div>
      <div className="exhibition-copy">
        <p className="folio">Geneva · London · New York</p>
        <h1>Private art advisory</h1>
        <button onClick={onOpenGallery}>Walk the gallery <ArrowRight size={19}/></button>
        <button className="exhibition-consult" onClick={onOpenConcierge}>Request a consultation <ArrowUpRight size={17}/></button>
      </div>
      <div className="exhibition-rail">
        <a href="#collection"><ArrowDown size={18}/> Explore collection</a>
        <div aria-live={playing ? "off" : "polite"} aria-atomic="true">
          <p key={slug}>{title}<small>{artist}</small></p>
        </div>
        <div className="work-controls">
          <button aria-label="Previous artwork" onClick={() => step(-1)}><ArrowLeft/></button>
          <button aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={15}/> : <Play size={15}/>}
          </button>
          <span>0{active + 1} / 0{works.length}</span>
          <button aria-label="Next artwork" onClick={() => step(1)}><ArrowRight/></button>
        </div>
      </div>
    </section>
  );
}
