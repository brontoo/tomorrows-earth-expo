import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, Check, Compass } from "lucide-react";
import { chapters } from "./chapters";

// The tip follows an open patch of the paper landscape in each resting frame.
const stops = [
  [79, 84, "What’s polluting the mangrove channels?"],
  [25, 78, "Why is a Dubai office using so much power?"],
  [72, 84, "Can yesterday’s waste become something new?"],
  [77, 70, "What happens when the mountain flowers disappear?"],
  [70, 56, "Can you bring a silent oyster bed back to life?"],
  [37, 79, "Can you reach the campers before the flood?"],
  [68, 81, "Can a growing city protect its coast and save water?"],
] as const;
export function chapterQuestion(index: number) {
  return stops[index][2];
}

export function PageCompass({
  index,
  earned,
  open,
}: {
  index: number;
  earned: boolean;
  open: (button: HTMLButtonElement) => void;
}) {
  const [x, y] = stops[index];
  return (
    <button
      type="button"
      className={"page-compass" + (earned ? " stamped" : "")}
      style={{ left: x + "%", top: y + "%" }}
      data-book-gesture="mission"
      onClick={e => open(e.currentTarget)}
      aria-label={"Explore " + chapters[index].name + " on the UAE map"}
    >
      <span className="seal-dial" aria-hidden="true">
        <svg viewBox="0 0 80 80" fill="none" stroke="currentColor">
          <circle cx="40" cy="40" r="36" strokeWidth="1.2" />
          <circle
            cx="40"
            cy="40"
            r="31"
            strokeDasharray="1 3.058"
            strokeWidth="4"
          />
          <path
            d="M40 6v10m0 48v10M6 40h10m48 0h10M20 20l5 5m30 30 5 5m-40 0 5-5m30-30 5-5"
            strokeWidth="2"
          />
          <g className="needle">
            <path fill="currentColor" d="M40 14 48 40H32Z" />
            <path d="M40 66 48 40H32Z" fill="#589d90" />
            <circle cx="40" cy="40" r="4" fill="#103b39" />
          </g>
        </svg>
        {earned && (
          <b>
            <Check size={16} strokeWidth={3} />
          </b>
        )}
      </span>
      <span className="seal-caption">
        Explore map <ArrowUpRight size={15} />
      </span>
    </button>
  );
}

export type PortalStart = { index: number; x: number; y: number };
export function AtlasJourney({
  start,
  close,
}: {
  start: PortalStart;
  close: (page: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    atlas = useRef<HTMLIFrameElement>(null);
  const [state, setState] = useState<"waiting" | "ready" | "failed">("waiting");
  const src =
    "/games/seven-emirates/index.html?book=" + chapters[start.index].id;
  const onReturn = useRef(close);
  onReturn.current = close;
  useLayoutEffect(() => {
    const layer = dialog.current!;
    const timer = window.setTimeout(() => setState("failed"), 12000);
    function message(e: MessageEvent) {
      if (
        e.origin !== location.origin ||
        e.source !== atlas.current?.contentWindow
      )
        return;
      if (e.data?.type === "atlas:ready") {
        clearTimeout(timer);
        setState("ready");
        atlas.current?.focus();
      } else if (e.data?.type === "atlas:book") {
        const page = chapters.findIndex(c => c.id === e.data.chapter);
        if (page >= 0) onReturn.current(page);
      }
    }
    window.addEventListener("message", message);
    layer.showModal();
    // Subscribe before loading, including on a warm cache.
    atlas.current!.src = src;
    return () => {
      clearTimeout(timer);
      window.removeEventListener("message", message);
      layer.close();
    };
  }, [src]);
  return (
    <dialog
      ref={dialog}
      className={"atlas-journey " + state}
      aria-label="UAE mission map"
      onCancel={e => {
        e.preventDefault();
        close(start.index);
      }}
      style={
        {
          "--cx": start.x + "px",
          "--cy": start.y + "px",
        } as React.CSSProperties
      }
    >
      <iframe
        ref={atlas}
        title="Explore the seven emirates"
        allowFullScreen
        tabIndex={state === "ready" ? 0 : -1}
      />
      {state !== "ready" && (
        <div className="atlas-wait">
          <Compass size={55} strokeWidth={1.15} />
          <p role="status">
            {state === "failed"
              ? "The interactive map is taking longer than usual."
              : "Finding " + chapters[start.index].name + "…"}
          </p>
          {state === "failed" && <a href={src}>Open map directly</a>}
          <button type="button" onClick={() => close(start.index)}>
            <BookOpen size={18} /> Back to book
          </button>
        </div>
      )}
    </dialog>
  );
}
