import { createPortal } from "react-dom";
import type { PresentationScene } from "../frames/presentation";
import { bookDiagnostics } from "../frames/FrameDiagnostics";
import { useEffect, useRef, useState, type RefObject } from "react";
import {
  BookGestureController,
  scopedGestureTarget,
  type BookFrameInput,
  type GestureView,
} from "./BookGestureController";
import {
  HandTrackingRuntime,
  runtimeForModel,
  type CameraStatus,
} from "./HandTrackingRuntime";
import { previewPoint, type Landmark } from "./GestureClassifier";
import "./gestures.css";
import { GESTURE_MODELS } from "./GestureModels";

const CONNECTIONS = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [5, 9],
  [9, 10],
  [10, 11],
  [11, 12],
  [9, 13],
  [13, 14],
  [14, 15],
  [15, 16],
  [13, 17],
  [17, 18],
  [18, 19],
  [19, 20],
  [0, 17],
];
const IDLE: GestureView = { mode: "idle", pointer: null, selected: false };
const sceneInstructions: Record<PresentationScene, string> = {
  entrance:
    "Close both fists and pull backward to enter, or move one fist sideways.",
  panorama: "Move one fist sideways to look around.",
  discovery:
    "Pull with both fists or move one fist sideways to approach the book.",
  book: "Move one fist sideways to turn the pages.",
};
const instructions = {
  "dual-fist-candidate": "Hold both fists steady to start.",
  "dual-fist-pull": "Two fists active · pull backward or push forward.",
  pointer: "Point to move the cursor. Pinch to select.",
  pinch: "Release the pinch before selecting again.",
};

function drawSkeleton(
  canvas: HTMLCanvasElement | null,
  hands: readonly (readonly Landmark[])[] | undefined,
  video: HTMLVideoElement | null
) {
  const ctx = canvas?.getContext("2d");
  if (!ctx || !canvas) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const hand of hands ?? []) {
    if (hand.length !== 21) continue;
    const points = hand.map(point =>
      previewPoint(
        point,
        canvas.width,
        canvas.height,
        video?.videoWidth || canvas.width,
        video?.videoHeight || canvas.height
      )
    );
    ctx.strokeStyle = "#ffffff";
    ctx.fillStyle = "#35c5ff";
    ctx.lineWidth = 2;
    for (const [a, b] of CONNECTIONS) {
      ctx.beginPath();
      ctx.moveTo(points[a].x, points[a].y);
      ctx.lineTo(points[b].x, points[b].y);
      ctx.stroke();
    }
    for (const p of points) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
}

/** Mounted only in the opt-in frame-book preview. Never starts a camera from an effect. */
export default function GestureControls({
  scope,
  input,
  scene = "book",
  suspended = false,
}: {
  scope: RefObject<HTMLElement | null>;
  input: RefObject<BookFrameInput | null>;
  scene?: PresentationScene;
  suspended?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null),
    skeleton = useRef<HTMLCanvasElement>(null),
    pointer = useRef<HTMLSpanElement>(null);
  const pointerPosition = useRef<GestureView["pointer"]>(null);
  const runtime = useRef<HandTrackingRuntime | null>(null);
  const controller = useRef(new BookGestureController());
  const [reverseDepth, setReverseDepth] = useState(false);
  const modelId = "current";
  const model = GESTURE_MODELS.current;
  const [camera, setCamera] = useState<CameraStatus>("off");
  const [message, setMessage] = useState(
    "Camera off · mouse, touch and keyboard available"
  );
  const [view, setView] = useState<GestureView>(IDLE);
  const [showSkeleton, setShowSkeleton] = useState(true);
  const skeletonEnabled = useRef(showSkeleton);
  skeletonEnabled.current = showSkeleton;
  const hover = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (suspended) runtime.current?.stop();
  }, [suspended]);
  const active = camera === "active",
    pending = camera === "loading" || camera === "permission";
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    let mounted = true,
      manualUntil = -Infinity,
      physicalHeld = false,
      tracking = false;
    let currentMode = IDLE.mode;
    const gestures = controller.current;
    const clearHover = () => {
      hover.current?.removeAttribute("data-gesture-hover");
      hover.current = null;
    };
    const renderPointer = (position: GestureView["pointer"]) => {
      pointerPosition.current = position;
      if (position && pointer.current) {
        pointer.current.style.translate = `${position.x}px ${position.y}px`;
      }
    };
    const parameters = new URLSearchParams(location.search);
    const slowerTrial =
      parameters.has("bookDiagnostics") &&
      parameters.get("gestureCadence") === "85";
    const instance = new HandTrackingRuntime(
      (result, now) => {
        if (!mounted) return;
        const rect = root.getBoundingClientRect();
        const left = Math.max(0, rect.left),
          top = Math.max(0, rect.top);
        const width = Math.max(0, Math.min(innerWidth, rect.right) - left);
        const height = Math.max(0, Math.min(innerHeight, rect.bottom) - top);
        const next = gestures.process(
          result,
          now,
          input.current,
          { left, top, width, height },
          physicalHeld || now < manualUntil || width === 0 || height === 0,
          (x, y) => {
            const target = scopedGestureTarget(root, x, y);
            if (!target) return false;
            target.click(); // Explicitly opted-in book control only; no global click dispatch.
            return true;
          }
        );
        const target = next.pointer
          ? scopedGestureTarget(root, next.pointer.x, next.pointer.y)
          : null;
        if (target !== hover.current) {
          clearHover();
          hover.current = target;
          target?.setAttribute("data-gesture-hover", "true");
        }
        renderPointer(next.pointer);
        if (skeletonEnabled.current) {
          const skeletonStarted = performance.now();
          drawSkeleton(skeleton.current, result.landmarks, video.current);
          bookDiagnostics()?.record("skeleton", {
            duration: performance.now() - skeletonStarted,
          });
        }
        // Position updates go to the cursor element. React only changes the mode or visibility.
        if (currentMode !== next.mode) {
          currentMode = next.mode;
          setView(next);
        }
      },
      (status, text) => {
        tracking = status === "active";
        if (mounted) {
          setCamera(status);
          setMessage(text);
        }
      },
      runtimeForModel(modelId, slowerTrial ? 85 : undefined)
    );
    runtime.current = instance;
    const manual = () => {
      manualUntil = performance.now() + 650;
      if (!tracking || currentMode === "idle") return;
      gestures.reset();
      clearHover();
      renderPointer(null);
      currentMode = "idle";
      setView(IDLE);
    };
    const down = () => {
      physicalHeld = true;
      manual();
    };
    const up = () => {
      ((physicalHeld = false), (tracking = false));
      let currentMode = IDLE.mode;
      manual();
    };
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") instance.stop();
      manual();
    };
    const visibility = () => {
      if (document.hidden)
        instance.stop(
          "Camera stopped when tab was hidden. Enable again to resume."
        );
    };
    const pagehide = () => instance.stop();
    root.addEventListener("pointerdown", down, true);
    root.addEventListener("pointermove", manual, true);
    root.addEventListener("keydown", key, true);
    root.addEventListener("wheel", manual, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("pagehide", pagehide);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      mounted = false;
      instance.stop();
      runtime.current = null;
      gestures.reset();
      clearHover();
      root.removeEventListener("pointerdown", down, true);
      root.removeEventListener("pointermove", manual, true);
      root.removeEventListener("keydown", key, true);
      root.removeEventListener("wheel", manual);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("pagehide", pagehide);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [scope, input, modelId]);
  return (
    <aside
      className="book-gesture-controls"
      data-camera-status={camera}
      data-gesture-mode={view.mode}
      data-book-model={modelId}
      data-model-sha256={model.sha256}
      aria-label="Optional hand controls"
    >
      <div className="book-gesture-bar">
        <button
          type="button"
          aria-pressed={active}
          onClick={() => {
            if (active || pending) runtime.current?.stop();
            else if (video.current) void runtime.current?.start(video.current);
          }}
        >
          {active || pending ? "Disable Camera" : "Enable Hand Controls"}
        </button>
        <span role="status" aria-live="polite">
          {active
            ? view.mode === "idle" || view.mode === "single-fist"
              ? sceneInstructions[scene]
              : instructions[view.mode]
            : message}
        </span>
      </div>
      <p className="book-gesture-privacy">
        Optional camera · processed locally · never transmitted, recorded or
        stored. Browser permission is requested only after enabling.
      </p>
      <div className="book-gesture-camera" hidden={!active && !pending}>
        <div className="book-gesture-preview">
          <video
            ref={video}
            muted
            playsInline
            aria-label="Local mirrored camera preview"
          />
          <canvas
            ref={skeleton}
            width={320}
            height={240}
            hidden={!showSkeleton}
            aria-hidden="true"
          />
        </div>
        <label>
          <input
            type="checkbox"
            checked={showSkeleton}
            onChange={e => setShowSkeleton(e.target.checked)}
          />{" "}
          Show hand landmarks
        </label>
        {(scene === "entrance" || scene === "discovery") && (
          <label>
            <input
              type="checkbox"
              checked={reverseDepth}
              onChange={event => {
                const reverse = event.target.checked;
                setReverseDepth(reverse);
                controller.current.setDepthDirection(reverse ? -1 : 1);
              }}
            />{" "}
            Reverse pull direction
          </label>
        )}
      </div>
      {(view.mode === "pointer" || view.mode === "pinch") &&
        createPortal(
          <span
            ref={element => {
              pointer.current = element;
              if (element && pointerPosition.current) {
                const { x, y } = pointerPosition.current;
                element.style.translate = `${x}px ${y}px`;
              }
            }}
            aria-hidden="true"
            className={`book-gesture-pointer ${view.mode === "pinch" ? "is-pinching" : ""}`}
          />,
          document.body
        )}
    </aside>
  );
}
