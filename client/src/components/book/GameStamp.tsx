import { fujairahBest } from "@shared/fujairahStamp";
import { floodBest } from "@shared/floodPassport";
import { useSyncExternalStore } from "react";
import { hasPearlStamp } from "@shared/pearlPassport";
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

function sharjahBest() {
  try {
    const value = localStorage.getItem("sevenEmirates:wasteWarriors:best:v2");
    return value && /^[23]$/.test(value) ? Number(value) : 0;
  } catch {
    return 0;
  }
}

export function useSharjahGameStamp() {
  return useSyncExternalStore(subscribe, sharjahBest, () => 0);
}

export function GameStamp({ stars, name }: { stars: number; name: string }) {
  if (!stars) return null;
  return (
    <span className="book-dubai-game">
      <span aria-hidden="true">
        {"★".repeat(stars)}
        {"☆".repeat(3 - stars)}
      </span>
      {name} game stamp · {stars}/3 on this browser
    </span>
  );
}

export function usePearlGameStamp() {
  return useSyncExternalStore(subscribe, hasPearlStamp, () => 0);
}

export function PearlMission({ stars }: { stars: number }) {
  return (
    <>
      <GameStamp stars={stars} name="Umm Al Quwain" />
      <a
        className="book-forest-entry"
        href="/games/umm-al-quwain-pearl/index.html?from=book"
      >
        Play The Pearl Diver’s Secret
      </a>
    </>
  );
}

export function useFloodGameStamp() {
  return useSyncExternalStore(subscribe, floodBest, () => 0);
}

export function FloodMission({ stars }: { stars: number }) {
  return (
    <>
      <GameStamp stars={stars} name="Ras Al Khaimah" />
      <a
        className="book-forest-entry"
        href="/games/ras-al-khaimah-before-the-flood/index.html?from=book"
      >
        Play Before the Flood
      </a>
    </>
  );
}

export function useFujairahGameStamp() {
  return useSyncExternalStore(subscribe, fujairahBest, () => 0);
}

export function FujairahMission({ stars }: { stars: number }) {
  return (
    <>
      <GameStamp stars={stars} name="Fujairah" />
      <a
        className="book-forest-entry"
        href="/games/fujairah-2050/index.html?from=book"
      >
        Play Fujairah 2050
      </a>
    </>
  );
}

function localPages() {
  try {
    return (
      (localStorage.getItem("sevenEmirates:inletSurvey:complete:v1") === "done"
        ? 1
        : 0) |
      (localStorage.getItem("sevenEmirates:natureLab:awards:v1") === "7"
        ? 2
        : 0)
    );
  } catch {
    return 0;
  }
}
export function useAtlasBadges() {
  const pages = useSyncExternalStore(subscribe, localPages, () => 0);
  return [
    pages & 1,
    useDubaiGameStamp(),
    useSharjahGameStamp(),
    pages & 2,
    usePearlGameStamp(),
    useFloodGameStamp(),
    useFujairahGameStamp(),
  ].map(Boolean);
}
