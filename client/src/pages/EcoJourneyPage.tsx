import { lazy, Suspense } from "react";
import { useSearch } from "wouter";

const FrameTravelBook = lazy(() => import("@/components/book/FrameTravelBook"));

export default function EcoJourneyPage() {
  const query = new URLSearchParams(useSearch());
  // Keep existing school links and the full, gesture-controlled library intact.
  if (
    ["heritage", "chapter", "spread", "bookDiagnostics"].some(key =>
      query.has(key)
    )
  ) {
    return (
      <Suspense fallback={<p role="status">Opening the book…</p>}>
        <FrameTravelBook />
      </Suspense>
    );
  }
  return (
    <iframe
      id="main-content"
      title="Seven Emirates · Interactive UAE map"
      src={
        "/games/seven-emirates/index.html?journey=1" +
        (query.get("lang") === "ar" ? "&lang=ar" : "")
      }
      allow="camera 'self'; fullscreen 'self'; autoplay 'self'"
      allowFullScreen
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        border: 0,
        background: "#041b27",
        zIndex: 10,
      }}
    />
  );
}
