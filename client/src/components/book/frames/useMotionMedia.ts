import { useEffect, useState } from "react";
import type { FrameManifest } from "./contracts";
import type { LibraryMedia } from "./presentation";
import {
  loadMotionMedia,
  type BookQuality,
  type MotionMedia,
} from "./motionProfile";

const url = import.meta.env.VITE_BOOK_MOTION_MANIFEST_URL?.trim();
const digest = import.meta.env.VITE_BOOK_MOTION_MANIFEST_SHA256?.trim();

export function useMotionMedia(
  manifest: FrameManifest | null,
  sourceSha: string | undefined,
  intro: LibraryMedia | undefined,
  introSha: string | undefined
) {
  const [quality, setQuality] = useState<BookQuality>("auto");
  const [loaded, setLoaded] = useState<{
    source: string;
    media: MotionMedia;
  }>();
  const source = `${sourceSha ?? ""}:${introSha ?? ""}`;
  const [failedSource, setFailedSource] = useState<string>();
  const failed = failedSource === source;
  const motion = loaded?.source === source ? loaded.media : undefined;
  const connection = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  const preferMotion =
    connection.connection?.saveData ||
    /(^|-)2g$|^3g$/.test(connection.connection?.effectiveType ?? "") ||
    (connection.deviceMemory !== undefined && connection.deviceMemory <= 2);
  const shouldLoad =
    quality === "motion" || (quality === "auto" && preferMotion);
  useEffect(() => {
    if (
      !shouldLoad ||
      motion ||
      failed ||
      !url ||
      !digest ||
      !manifest ||
      !sourceSha
    )
      return;
    const abort = new AbortController();
    const timeout = window.setTimeout(
      () => abort.abort(new Error("Motion profile timed out")),
      15000
    );
    void loadMotionMedia(
      url,
      digest,
      {
        version: manifest.mediaVersion,
        sha256: sourceSha,
        frames: manifest.frames,
      },
      intro && introSha
        ? {
            version: intro.manifest.mediaVersion,
            sha256: introSha,
            frames: intro.manifest.frames,
          }
        : undefined,
      abort.signal
    )
      .then(media => {
        if (!abort.signal.aborted) setLoaded({ source, media });
      })
      .catch(() => {
        if (
          !abort.signal.aborted ||
          abort.signal.reason?.message === "Motion profile timed out"
        )
          setFailedSource(source);
      })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      window.clearTimeout(timeout);
      abort.abort();
    };
  }, [
    shouldLoad,
    motion,
    failed,
    manifest,
    sourceSha,
    intro,
    introSha,
    source,
  ]);

  return {
    available: Boolean(url && digest),
    quality,
    setQuality: (value: BookQuality) => {
      setFailedSource(undefined);
      setQuality(value);
    },
    motion: shouldLoad ? motion : undefined,
    failed,
  };
}
