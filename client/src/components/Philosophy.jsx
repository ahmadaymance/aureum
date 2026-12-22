import React from "react";

export default function Philosophy() {
  return (
    <>
    <section id="philosophy" className="advisory-note">
      <p className="folio" data-reveal>Our philosophy</p>
      <div data-reveal>
        <h2>A collection begins with <em>a way of seeing.</em></h2>
        <p>Which works stay with you long after you leave a gallery? We start there. From a first acquisition to the care of a family collection, we research each work’s history, arrange private viewings and advise on what belongs alongside it.</p>
        <a href="#services">Explore our services ↗</a>
      </div>
    </section>
    <div className="gallery-walk" aria-hidden="true">
      <div><img src="/images/salon.png" alt="" /><span>Aureum</span></div>
    </div>
    </>
  );
}
