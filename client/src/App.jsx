import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import Services from "./components/Services";
import Collection from "./components/Collection";
import GalleryWalkthrough from "./components/GalleryWalkthrough";
import ArtworkModal from "./components/ArtworkModal";
import InquiryModal from "./components/InquiryModal";
import PrivateViewingRoom from "./components/PrivateViewingRoom";
import ConciergeModal from "./components/ConciergeModal";
import PatronVaultModal from "./components/PatronVaultModal";
import PortfolioCalculator from "./components/PortfolioCalculator";
import SalonDirectory from "./components/SalonDirectory";
import ArtworkComparisonModal from "./components/ArtworkComparisonModal";
import CuratorChat from "./components/CuratorChat";
import Journal from "./components/Journal";
import Journey from "./components/Journey";
import Numbers from "./components/Numbers";
import MembershipCTA from "./components/MembershipCTA";
import Footer from "./components/Footer";

export default function App() {
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [inquiryArtwork, setInquiryArtwork] = useState(null);
  const [comparingPair, setComparingPair] = useState(null); // [artA, artB]
  const [request, setRequest] = useState(null);
  const consult = () => setRequest({});
  const [isPVROpen, setIsPVROpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isVaultOpen, setIsVaultOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Toast notifier helper
  const showToast = (message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  useEffect(() => {
    const root = document.querySelector(".aureum-app");
    const walk = root.querySelector(".gallery-walk");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
        } else if (entry.boundingClientRect.top > window.innerHeight) {
          entry.target.classList.remove("revealed");
        }
      }
    }, { rootMargin: "0px 0px -6% 0px" });

    const watch = node => {
      if (!(node instanceof Element)) return;
      if (node.matches("[data-reveal]")) observer.observe(node);
      node.querySelectorAll("[data-reveal]").forEach(el => observer.observe(el));
    };
    watch(root);
    const updates = new MutationObserver(records => {
      records.forEach(record => {
        record.addedNodes.forEach(watch);
        record.removedNodes.forEach(node => {
          if (!(node instanceof Element)) return;
          observer.unobserve(node);
          node.querySelectorAll("[data-reveal]").forEach(el => observer.unobserve(el));
        });
      });
    });
    updates.observe(root, { childList: true, subtree: true });

    let frame;
    const render = () => {
      frame = null;
      const rect = walk.getBoundingClientRect();
      const viewport = window.innerHeight;
      if (reduced.matches) return;
      const progress = Math.min(1, Math.max(0, (viewport - rect.top) / rect.height));
      walk.style.setProperty("--travel", progress);
      root.style.setProperty("--read", window.scrollY / Math.max(1, document.documentElement.scrollHeight - viewport));
    };
    const schedule = () => { frame ??= requestAnimationFrame(render); };
    render();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      observer.disconnect();
      updates.disconnect();
    };
  }, []);

  // Handler for inquiring directly from Artwork Dossier
  const handleInquireFromArtwork = (art) => {
    setIsPVROpen(false);
    setSelectedArtwork(null);
    setComparingPair(null);
    setInquiryArtwork(art);
  };

  return (
    <div className="aureum-app">
      {/* Navigation */}
      <Navbar
        onOpenConcierge={() => setRequest({membership:true})}
        onOpenVault={() => setIsVaultOpen(true)}
        onOpenPVR={() => setIsPVROpen(true)}
      />

      {/* Hero */}
      <Hero onOpenConcierge={consult} onOpenGallery={() => setIsGalleryOpen(true)} />

      {/* Philosophy */}
      <Philosophy />

      {/* Collection Catalog with Comparative Analysis */}
      <Collection
        onSelectArtwork={(art) => setSelectedArtwork(art)}
        onOpenPVR={() => setIsPVROpen(true)}
        onCompareArtworks={(a, b) => setComparingPair([a, b])}
      />

      {/* Three Pillars Services */}
      <Services onOpenConcierge={topic => setRequest({topic})} />

      {/* Generational Capital Allocation & Portfolio Calculator */}
      <PortfolioCalculator
        onOpenConcierge={consult}
        onShowToast={showToast}
      />

      {/* Global Private Salons & Bonded Vaults Directory */}
      <SalonDirectory onOpenConcierge={city => setRequest({ meeting: city + " salon" })} />

      {/* Curatorial Monographs / Journal */}
      <Journal onOpenConcierge={consult} />

      {/* The Aureum Journey */}
      <Journey onOpenConcierge={consult} />

      {/* Figures & Stats */}
      <Numbers />

      {/* Membership Invitation CTA */}
      <MembershipCTA onOpenConcierge={() => setRequest({membership:true})} />

      {/* Footer */}
      <Footer
        onOpenConcierge={consult}
        onShowToast={showToast}
      />

      {/* --- Modals & Overlays --- */}

      {isGalleryOpen && (
        <GalleryWalkthrough
          onClose={() => setIsGalleryOpen(false)}
          onSelectArtwork={setSelectedArtwork}
        />
      )}

      {/* Artwork Provenance Dossier & "View on Wall" Simulator */}
      {selectedArtwork && (
        <ArtworkModal
          artwork={selectedArtwork}
          onClose={() => setSelectedArtwork(null)}
          onInquire={handleInquireFromArtwork}
        />
      )}

      {/* Masterwork Comparative Analysis Modal */}
      {comparingPair && (
        <ArtworkComparisonModal
          artA={comparingPair[0]}
          artB={comparingPair[1]}
          onClose={() => setComparingPair(null)}
          onInquire={handleInquireFromArtwork}
        />
      )}

      {/* Specific Artwork Acquisition Inquiry */}
      {inquiryArtwork && (
        <InquiryModal
          artwork={inquiryArtwork}
          onClose={() => setInquiryArtwork(null)}
        />
      )}

      {/* Gated Private Viewing Room */}
      {isPVROpen && <PrivateViewingRoom
        isOpen={isPVROpen}
        onClose={() => setIsPVROpen(false)}
        onSelectArtwork={(art) => setSelectedArtwork(art)}
        onInquire={handleInquireFromArtwork}
      />}

      {request && <ConciergeModal
        membership={request.membership}
        context={request}
        onClose={() => setRequest(null)}
      />}

      {/* Authenticated VIP Patron Vault */}
      {isVaultOpen && <PatronVaultModal
        onClose={() => setIsVaultOpen(false)}
      />}

      {/* Floating Confidential Advisory Concierge Desk */}
      <CuratorChat
        onMembership={() => setRequest({membership:true})}
        onOpenConcierge={consult}
        onOpenPVR={() => setIsPVROpen(true)}
        onSelectArtworkId={(id) => {
          // Find artwork by id
          fetch(`/api/artworks/${id}`)
            .then((r) => r.json())
            .then((d) => d.data && setSelectedArtwork(d.data));
        }}
      />

      {/* Toast Notification Container */}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className="toast">
            <span style={{ color: "var(--gold)" }}>✦</span>
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
