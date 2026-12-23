import React, { useState, useEffect } from "react";
import { ArrowUpRight, Check, Lock, Scale, Search } from "lucide-react";

export default function Collection({ onSelectArtwork, onOpenPVR, onCompareArtworks }) {
  const [artworks, setArtworks] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [compareList, setCompareList] = useState([]);

  const categories = [
    { id: "all", label: "All works" },
    { id: "contemporary", label: "Contemporary Geometric" },
    { id: "blue-chip", label: "Modern Blue-Chip" },
    { id: "sculptural", label: "Sculptural Works" },
    { id: "commission", label: "Private Commissions" },
    { id: "digital-study", label: "Digital works" }
  ];

  useEffect(() => {
    const request = new AbortController();
    const load = async () => {
      try {
        setLoading(true);
        setLoadFailed(false);
        const params = new URLSearchParams();
        if (activeCategory !== "all") params.set("category", activeCategory);
        if (searchQuery.trim()) params.set("query", searchQuery.trim());
        const res = await fetch(`/api/artworks?${params}`, { signal: request.signal });
        if (!res.ok) throw new Error("Catalogue request failed");
        const json = await res.json();
        if (!request.signal.aborted) setArtworks(json.data || []);
      } catch {
        if (!request.signal.aborted) setLoadFailed(true);
      } finally {
        if (!request.signal.aborted) setLoading(false);
      }
    };
    load();
    return () => request.abort();
  }, [activeCategory, searchQuery]);

  const toggleCompare = (art) => {
    if (compareList.find((c) => c.id === art.id)) {
      setCompareList(compareList.filter((c) => c.id !== art.id));
    } else {
      if (compareList.length >= 2) {
        setCompareList([compareList[1], art]);
      } else {
        setCompareList([...compareList, art]);
      }
    }
  };

  return (
    <section id="collection" className="collection" aria-labelledby="collection-title">
      <div className="container container--wide">
        <header className="catalogue-heading" data-reveal>
          <h2 id="collection-title" tabIndex={-1}>Selected works</h2>
          <p>Explore the collection. Open a work for its provenance, valuation and private enquiry options.</p>
        </header>
        <div className="gallery-controls">
          <div className="gallery-tabs" role="group" aria-label="Filter by category">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={activeCategory === cat.id}
                className={`tab-btn ${activeCategory === cat.id ? "active" : ""}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="gallery-search-wrap">
            <Search className="search-icon" size={16} aria-hidden="true" />
            <input
              type="search"
              aria-label="Search by artist, title, or medium"
              placeholder="Artist, title or medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="gallery-search-input"
            />
          </div>
        </div>

        {/* Floating Compare Drawer Bar */}
        {compareList.length > 0 && (
          <div className="compare-tray">
            <span aria-live="polite">{compareList.map(work => work.title).join("  /  ")}{compareList.length === 1 && " · Choose one more work"}</span>
            {compareList.length === 2 && <button className="btn-gold" onClick={() => onCompareArtworks(...compareList)}>Compare works ↗</button>}
            <button onClick={() => setCompareList([])}>Clear</button>
          </div>
        )}

        <p className="catalogue-results" role="status">
          {loading ? "Loading works…" : loadFailed ? "The catalogue couldn’t load." : `${artworks.length} ${artworks.length === 1 ? "work" : "works"}`}
        </p>
        <div className="gallery-grid" aria-busy={loading}>
          {loadFailed ? (
            <p className="catalogue-empty">Refresh the page to try again.</p>
          ) : !loading && artworks.length === 0 ? (
            <div className="catalogue-empty">
              <p>No works match your filters.</p>
              <button className="btn-gold" onClick={() => { setActiveCategory("all"); setSearchQuery(""); }}>
                Reset filters
              </button>
            </div>
          ) : !loading && (
            artworks.map((item) => {
              const isComparing = compareList.some((c) => c.id === item.id);
              return (
                <article key={item.id} className="gallery-item">
                  <button className="gallery-work" onClick={() => onSelectArtwork(item)} aria-label={`View dossier for ${item.title}`}>
                    <span className="gallery-art" data-reveal>
                      <img src={item.image} alt="" loading="lazy" />
                    </span>
                    <span className="gallery-title">
                      {item.title}<ArrowUpRight size={19} aria-hidden="true" />
                    </span>
                  </button>
                  <p className="gallery-credit">{item.artist}, {item.year}</p>
                  <p className="gallery-meta">{item.medium} · {item.dimensions}</p>
                  <div className="gallery-valuation">
                    <span className="gallery-status" data-status={item.statusType}>{item.status}</span>
                    {item.valuation && <span>Valuation {item.valuation}</span>}
                  </div>
                  <div className="gallery-actions">
                    <button
                      className="gallery-compare"
                      onClick={() => toggleCompare(item)}
                      aria-pressed={isComparing} aria-label={"Compare " + item.title}
                    >
                      {isComparing ? <Check size={15} /> : <Scale size={15} />}
                      {isComparing ? "Selected for comparison" : "Compare"}
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Private Viewing Room Gated Banner */}
        <button className="viewing-door" onClick={onOpenPVR} data-reveal>
          <Lock size={20}/> Private viewing room <span>Enter with passcode ↗</span>
        </button>
      </div>
    </section>
  );
}
