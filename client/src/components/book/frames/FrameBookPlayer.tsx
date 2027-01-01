import { createPortal } from "react-dom";
import { useEffect, useRef, useState, type RefObject } from "react";
import type { EmirateChapterId, FrameManifest } from "./contracts";
import {
  FrameScheduler,
  adaptivePolicy,
  withMotionBudget,
} from "./FrameScheduler";
import { FrameTimeline, type TimelineState } from "./FrameTimeline";
import { bookDiagnostics } from "./FrameDiagnostics";
import { decodeFrameBytes } from "./manifest";
import {
  motionFrameTransport,
  type BookQuality,
  type MotionMedia,
} from "./motionProfile";
import {
  framePresentation,
  type LibraryMedia,
  type PresentationScene,
} from "./presentation";
import type { BookFrameInput } from "../gestures/BookGestureController";
import "./frames.css";
interface Props {
  controlArea?: HTMLDivElement | null;
  motion?: MotionMedia;
  initialMotion?: MotionMedia;
  quality?: {
    value: BookQuality;
    set(value: BookQuality): void;
    motionHeight: number;
  };
  gestureInput?: RefObject<BookFrameInput | null>;
  manifest: FrameManifest;
  baseUrl: string;
  intro?: LibraryMedia;
  chapter: number;
  reduced: boolean;
  interactive: boolean;
  initialFrame?: number;
  firstFrameUrl?: string;
  initialFrameBytes?: ArrayBuffer;
  seedFrame?: number;
  /** Explicit user navigation is separate from the chapter inferred from a displayed frame. */
  navigation?: { serial: number; frame: number };
  followChapterProp?: boolean;
  onChapter: (id: EmirateChapterId) => void;
  onFrameDisplayed?: (frame: number, scene: PresentationScene) => void;
  onSettledFrame?: (frame: number | null) => void;
  onReady: () => void;
  onFallback: () => void;
}
export default function FrameBookPlayer(props: Props) {
  const {
    manifest,
    baseUrl,
    intro,
    chapter,
    reduced,
    gestureInput,
    firstFrameUrl,
    motion,
  } = props;
  const root = useRef<HTMLDivElement>(null),
    canvas = useRef<HTMLCanvasElement>(null),
    slider = useRef<HTMLInputElement>(null);
  const timeline = useRef<FrameTimeline | null>(null);
  const turn = useRef<number | null>(null);
  const stopTurn = () => {
    if (turn.current !== null) cancelAnimationFrame(turn.current);
    turn.current = null;
  };
  const bookStart = intro?.manifest.frameCount ?? 0;
  const frameCount = bookStart + manifest.frameCount;
  const live = useRef(props);
  live.current = props;
  const initial = useRef(
    props.initialFrame ??
      (intro?.manifest.frameCount ?? 0) +
        manifest.chapters[chapter].restingFrame
  );
  const [view, setView] = useState<TimelineState>({
    requested: initial.current,
    displayed: null,
    error: null,
  });
  const drag = useRef<{
    id: number;
    x: number;
    frame: number;
    scale: number;
  } | null>(null);
  const lastUI = useRef(-Infinity);
  const resumeFrame = useRef(initial.current);
  const lastView = useRef(view);
  useEffect(() => {
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    // Wide tablets also need the mobile budget; viewport width alone is insufficient.
    const mobile =
      matchMedia("(max-width:767px)").matches ||
      /Android|iPhone|iPad/i.test(nav.userAgent) ||
      (/Macintosh/i.test(nav.userAgent) && nav.maxTouchPoints > 1);
    const presentation = framePresentation(manifest, baseUrl, intro);
    const optimized = motion && motionFrameTransport(motion, bookStart);
    const policy = adaptivePolicy({
      mobile,
      deviceMemory: nav.deviceMemory,
      saveData: nav.connection?.saveData,
    });
    const scheduler = new FrameScheduler(
      presentation,
      baseUrl,
      motion ? withMotionBudget(policy, motion.manifest) : policy,
      (frame, signal, foreground) =>
        optimized?.load(frame, signal, foreground) ??
        presentation.load(frame, signal, foreground),
      (bytes, signal, frame) =>
        decodeFrameBytes(bytes, signal, optimized?.size(frame))
    );
    if (live.current.initialMotion === motion && live.current.initialFrameBytes)
      scheduler.seedEncoded(
        live.current.seedFrame ?? 0,
        live.current.initialFrameBytes
      );
    let lastChapter = -1,
      lastSettled: number | null = null,
      first = true;
    let statusTimer: number | undefined;
    let pendingView: TimelineState | undefined;
    const publishStatus = () => {
      if (statusTimer !== undefined) window.clearTimeout(statusTimer);
      statusTimer = undefined;
      if (pendingView) {
        lastUI.current = performance.now();
        lastView.current = pendingView;
        setView(pendingView);
      }
    };
    const context = canvas.current?.getContext("2d", { alpha: false });
    const player = new FrameTimeline(
      scheduler,
      (image, frame) => {
        if (!context) throw new Error("Full HD canvas is unavailable");
        context.drawImage(image, 0, 0, 1920, 1080);
        // Never change canvas width/height, clear it or hide a successful image while loading.
        if (first) {
          canvas.current!.style.visibility = "visible";
          if (root.current)
            root.current.dataset.frameProfile = motion ? "motion" : "full";
        }
        if (root.current) root.current.dataset.frameDisplayed = String(frame);
        const local = frame - presentation.bookStart;
        const active = manifest.chapters.findIndex(
          c => local >= c.startInclusive && local < c.endExclusive
        );
        live.current.onFrameDisplayed?.(frame, presentation.sceneAt(frame));
        if (active !== lastChapter) {
          lastChapter = active;
          if (active >= 0)
            live.current.onChapter(manifest.chapters[active].chapterId);
        }
        if (first || live.current.followChapterProp !== false) {
          first = false;
          live.current.onReady();
        }
      },
      state => {
        const settled =
          state.displayed === state.requested ? state.displayed : null;
        if (settled !== lastSettled) {
          lastSettled = settled;
          live.current.onSettledFrame?.(settled);
        }
        if (
          root.current &&
          root.current.dataset.frameRequested !== String(state.requested)
        )
          root.current.dataset.frameRequested = String(state.requested);
        if (slider.current && slider.current.valueAsNumber !== state.requested)
          slider.current.value = String(state.requested);

        // Keep showing the previous valid image when the profile switches.
        const next =
          state.displayed === null && lastView.current.displayed !== null
            ? { ...state, displayed: lastView.current.displayed }
            : state;
        const previous = lastView.current;
        if (
          next.requested !== previous.requested ||
          next.displayed !== previous.displayed ||
          next.error !== previous.error
        ) {
          pendingView = next;
          const elapsed = performance.now() - lastUI.current;
          if (
            elapsed >= 100 ||
            next.error !== previous.error ||
            previous.displayed === null
          )
            publishStatus();
          else if (statusTimer === undefined)
            statusTimer = window.setTimeout(publishStatus, 100 - elapsed);
        } else {
          pendingView = undefined;
        }
        bookDiagnostics()?.record("scheduler", scheduler.stats);
      },
      resumeFrame.current
    );
    timeline.current = player;
    if (root.current) {
      root.current.dataset.framePolicy = mobile ? "mobile" : "desktop";
      root.current.dataset.schedulerId = String(performance.now());
    }
    if (gestureInput)
      gestureInput.current = {
        frameCount: presentation.frameCount,
        depthRange: () => presentation.dualRangeAt(player.state.requested),
        frameRateScale: () =>
          player.state.requested < presentation.bookStart
            ? (presentation.introFps ?? 24) / 24
            : 1,
        getFrame: () => player.state.requested,
        isAvailable: () => live.current.interactive && drag.current === null,
        seekTo: frame => {
          if (live.current.interactive) {
            stopTurn();
            player.seek(frame);
          }
        },
      };
    return () => {
      stopTurn();
      resumeFrame.current = player.state.requested;
      if (statusTimer !== undefined) window.clearTimeout(statusTimer);
      timeline.current = null;
      if (gestureInput) gestureInput.current = null;
      player.dispose();
    };
  }, [manifest, baseUrl, intro, motion, bookStart, gestureInput]);
  useEffect(() => {
    if (props.followChapterProp !== false)
      timeline.current?.seek(
        bookStart + manifest.chapters[chapter].restingFrame
      );
  }, [bookStart, chapter, manifest, props.followChapterProp]);
  useEffect(() => {
    const player = timeline.current,
      target = props.navigation?.frame;
    if (!player || target === undefined) return;
    // Sample the actual page turn only between neighbouring spreads. The
    // scheduler still owns decoding and may skip slow frames on a cold cache.
    const start = player.state.requested,
      distance = target - start;
    const saveData = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData;
    if (
      !motion ||
      reduced ||
      saveData ||
      Math.abs(distance) !== 239 ||
      start < bookStart
    ) {
      player.seek(target);
      return;
    }
    const began = performance.now();
    let last = -50;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - began) / 980));
      if (t === 1 || now - last >= 31) {
        last = now;
        player.seek(start + Math.round(distance * t));
      }
      turn.current = t === 1 ? null : requestAnimationFrame(tick);
    };
    turn.current = requestAnimationFrame(tick);
    return stopTurn;
  }, [props.navigation]);
  useEffect(() => {
    if (!props.interactive && turn.current !== null) {
      stopTurn();
      if (props.navigation) timeline.current?.seek(props.navigation.frame);
    }
  }, [props.interactive, props.navigation]);
  const seek = (frame: number, inputAt?: number) => {
    stopTurn();
    if (live.current.interactive) timeline.current?.seek(frame, inputAt);
  };
  const position = () => timeline.current?.state.requested ?? initial.current;
  const frameScale = (frame: number) =>
    frame < bookStart ? (intro?.manifest.fps ?? 24) / 24 : 1;
  const finish = (el: HTMLCanvasElement, id: number) => {
    drag.current = null;
    if (el.hasPointerCapture(id)) el.releasePointerCapture(id);
  };
  const controls = (
    <div className="frame-book-controls">
      <button
        type="button"
        data-book-gesture="frame-step"
        onClick={() => seek(position() - 1)}
        disabled={!props.interactive || view.requested === 0}
      >
        Previous frame
      </button>
      <label>
        {intro ? "Journey frame" : "Book frame"}
        <input
          ref={slider}
          type="range"
          min={0}
          max={frameCount - 1}
          step={1}
          defaultValue={initial.current}
          disabled={!props.interactive}
          onChange={e => seek(Number(e.target.value))}
        />
      </label>
      <button
        type="button"
        data-book-gesture="frame-step"
        onClick={() => seek(position() + 1)}
        disabled={!props.interactive || view.requested === frameCount - 1}
      >
        Next frame
      </button>
      {props.quality && (
        <label className="book-quality">
          Book quality
          <select
            value={props.quality.value}
            onChange={event =>
              props.quality?.set(event.target.value as BookQuality)
            }
          >
            <option value="full">Full HD (1080p)</option>
            <option value="motion">
              Motion ({props.quality.motionHeight}p)
            </option>
          </select>
        </label>
      )}
      <output aria-live="off">
        {view.displayed === null
          ? "Loading journey frame"
          : `Frame ${view.displayed} / ${frameCount - 1}`}
      </output>
      {reduced && (
        <span>Reduced motion: frames move only with your input.</span>
      )}
      {view.error ? (
        <div role="alert">
          {view.error}{" "}
          <button type="button" onClick={() => timeline.current?.retry()}>
            Retry frame
          </button>
          {props.followChapterProp !== false && (
            <button type="button" onClick={props.onFallback}>
              Use legacy book
            </button>
          )}
        </div>
      ) : (
        view.displayed !== view.requested && (
          <span role="status">Loading requested frame…</span>
        )
      )}
    </div>
  );
  return (
    <div
      className="frame-book-player"
      ref={root}
      data-frame-requested={initial.current}
      data-frame-displayed=""
    >
      <div className="frame-book-surface">
        {firstFrameUrl && view.displayed === null && (
          <img
            className="frame-book-placeholder"
            src={firstFrameUrl}
            alt={
              initial.current < bookStart
                ? "Umm Al Emarat School Library entrance"
                : "The Seven Emirates book"
            }
            aria-hidden={view.displayed !== null}
          />
        )}
        <canvas
          ref={canvas}
          width={1920}
          height={1080}
          style={{ visibility: view.displayed === null ? "hidden" : "visible" }}
          tabIndex={0}
          role="group"
          aria-label={`${view.requested < bookStart ? "Umm Al Emarat School Library" : "Seven Emirates book"}. Drag left to advance, right to reverse. Arrow keys step frames.`}
          onKeyDown={e => {
            let n: number | undefined;
            const current = position();
            const step = e.shiftKey ? Math.round(24 * frameScale(current)) : 1;
            if (e.key === "ArrowRight") n = current + step;
            if (e.key === "ArrowLeft") n = current - step;
            if (e.key === "Home") n = 0;
            if (e.key === "End") n = frameCount - 1;
            if (n !== undefined) {
              e.preventDefault();
              seek(n);
            }
          }}
          onPointerDown={e => {
            if (!props.interactive || e.button !== 0 || !e.isPrimary) return;
            stopTurn();
            const frame = position();
            drag.current = {
              id: e.pointerId,
              x: e.clientX,
              frame,
              scale: frameScale(frame),
            };
            e.currentTarget.setPointerCapture(e.pointerId);
            e.currentTarget.focus();
          }}
          onPointerMove={e => {
            const held = drag.current;
            if (!held || held.id !== e.pointerId) return;
            seek(
              held.frame +
                Math.round(
                  ((held.x - e.clientX) /
                    Math.max(350, e.currentTarget.clientWidth)) *
                    239 *
                    held.scale
                ),
              e.timeStamp
            );
          }}
          onPointerUp={e => finish(e.currentTarget, e.pointerId)}
          onPointerCancel={e => finish(e.currentTarget, e.pointerId)}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
        />
      </div>
      {props.controlArea ? createPortal(controls, props.controlArea) : controls}
      {props.controlArea && view.error && (
        <div className="reader-retry" role="alert">
          {view.error}{" "}
          <button type="button" onClick={() => timeline.current?.retry()}>
            Retry frame
          </button>
        </div>
      )}
    </div>
  );
}
