import { useSyncExternalStore } from "react";
import { dubaiBest } from "@shared/dubaiStamp";

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener("pageshow", refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener("pageshow", refresh);
  };
}

// The game can also be played as a guest. This browser souvenir never
// contributes to the server-verified chapter total or to teacher records.
export function useDubaiGameStamp() {
  return useSyncExternalStore(subscribe, dubaiBest, () => 0);
}

export function DubaiGameStamp({ stars }: { stars: number }) {
  if (!stars) return null;
  return (
    <span className="book-dubai-game">
      <span aria-hidden="true">
        {"★".repeat(stars)}
        {"☆".repeat(3 - stars)}
      </span>
      Dubai game stamp · {stars}/3 on this browser
    </span>
  );
}
