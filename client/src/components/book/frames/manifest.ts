import type { FrameManifest, FrameRange } from "./contracts";
import { bookDiagnostics } from "./FrameDiagnostics";

const ids = [
  "abu-dhabi",
  "dubai",
  "sharjah",
  "ajman",
  "umm-al-quwain",
  "ras-al-khaimah",
  "fujairah",
];
const integer = (v: unknown): v is number =>
  Number.isSafeInteger(v) && Number(v) >= 0;
const key = (v: unknown): v is string =>
  typeof v === "string" &&
  /^[\w./-]+$/.test(v) &&
  !v.startsWith("/") &&
  !v.split("/").includes("..");

/** Validate external JSON before treating it as the Phase 1 media contract. */
export function validateFrameManifest(value: unknown): FrameManifest {
  const m = value as FrameManifest | null;
  if (
    !m ||
    m.schemaVersion !== 1 ||
    typeof m.mediaVersion !== "string" ||
    !m.mediaVersion ||
    m.width !== 1920 ||
    m.height !== 1080 ||
    m.frameCount !== 1673 ||
    !Array.isArray(m.frames) ||
    m.frames.length !== m.frameCount ||
    !Array.isArray(m.chapters) ||
    m.chapters.length !== 7
  )
    throw new Error("Invalid Full HD frame manifest");
  m.frames.forEach((f, index) => {
    if (
      !f ||
      f.index !== index ||
      f.width !== 1920 ||
      f.height !== 1080 ||
      !key(f.url) ||
      !integer(f.byteLength) ||
      f.byteLength === 0 ||
      !/^[a-f0-9]{64}$/.test(f.sha256) ||
      !f.source ||
      typeof f.source.videoId !== "string" ||
      !integer(f.source.frameIndex) ||
      !Number.isFinite(f.source.timestampSeconds) ||
      f.source.timestampSeconds < 0
    )
      throw new Error(`Invalid frame record ${index}`);
  });
  if (new Set(m.frames.map(f => f.url)).size !== m.frameCount)
    throw new Error("Duplicate frame asset keys");
  let end = 0;
  m.chapters.forEach((c, index) => {
    if (
      !c ||
      c.chapterId !== ids[index] ||
      c.startInclusive !== end ||
      !integer(c.endExclusive) ||
      c.endExclusive <= end ||
      c.endExclusive > m.frameCount ||
      !integer(c.restingFrame) ||
      c.restingFrame < end ||
      c.restingFrame >= c.endExclusive ||
      !Array.isArray(c.keyframes) ||
      c.keyframes.some(f => !integer(f) || f < end || f >= c.endExclusive) ||
      !key(c.fallbackUrl) ||
      !m.frames
        .slice(c.startInclusive, c.endExclusive)
        .some(f => f.url === c.fallbackUrl)
    )
      throw new Error(`Invalid chapter range ${index}`);
    end = c.endExclusive;
  });
  if (end !== m.frameCount)
    throw new Error("Chapter ranges do not cover the sequence");
  return m;
}

/** Merge adjacent permitted ranges; scrubbing cannot leap across a locked gap. */
export function scrubRange(
  current: number,
  ranges: readonly FrameRange[]
): FrameRange | undefined {
  const merged: FrameRange[] = [];
  for (const range of [...ranges].sort(
    (a, b) => a.startInclusive - b.startInclusive
  )) {
    const previous = merged[merged.length - 1];
    if (previous && range.startInclusive <= previous.endExclusive)
      merged[merged.length - 1] = {
        startInclusive: previous.startInclusive,
        endExclusive: Math.max(previous.endExclusive, range.endExclusive),
      };
    else merged.push(range);
  }
  return merged.find(
    r => current >= r.startInclusive && current < r.endExclusive
  );
}

export function restrictFrame(
  requested: number,
  current: number,
  ranges: readonly FrameRange[]
): number {
  if (!integer(requested)) return current;
  const active = scrubRange(current, ranges);
  return active
    ? Math.max(
        active.startInclusive,
        Math.min(active.endExclusive - 1, requested)
      )
    : current;
}

export async function sha256Hex(bytes: ArrayBuffer): Promise<string> {
  return Array.from(
    new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)),
    value => value.toString(16).padStart(2, "0")
  ).join("");
}

export async function loadFrameImage(
  manifest: FrameManifest,
  frame: number,
  baseUrl: string,
  signal: AbortSignal
): Promise<ImageBitmap> {
  return decodeFrameBytes(
    await loadFrameBytes(manifest, frame, baseUrl, signal),
    signal
  );
}

export async function loadFrameBytes(
  manifest: {
    frames: readonly { url: string; byteLength: number; sha256: string }[];
  },
  frame: number,
  baseUrl: string,
  signal: AbortSignal,
  priority: "high" | "low" = "high",
  diagnosticFrame = frame,
  cache?: RequestCache
): Promise<ArrayBuffer> {
  const record = manifest.frames[frame];
  if (!record) throw new Error("Unknown frame index");
  const started = performance.now();
  const response = await fetch(new URL(record.url, baseUrl), {
    signal,
    credentials: "omit",
    priority,
    cache,
  });
  bookDiagnostics()?.record("http", {
    frame: diagnosticFrame,
    status: response.status,
    cacheControl: response.headers.get("cache-control"),
    age: response.headers.get("age"),
    cdnCache:
      response.headers.get("cf-cache-status") ??
      response.headers.get("x-cache"),
  });
  if (!response.ok)
    throw new Error(`Frame request failed (${response.status})`);
  const headersAt = performance.now();
  const bytes = await response.arrayBuffer();
  const transferredAt = performance.now();
  const timing = bookDiagnostics()
    ? (performance
        .getEntriesByName?.(new URL(record.url, baseUrl).href, "resource")
        .slice(-1)[0] as PerformanceResourceTiming | undefined)
    : undefined;
  const resourceTiming =
    timing && (timing.transferSize > 0 || timing.encodedBodySize > 0)
      ? {
          transferSize: timing.transferSize,
          encodedBodySize: timing.encodedBodySize,
          bodyNetworkMs: timing.responseEnd - timing.responseStart,
        }
      : null;
  bookDiagnostics()?.record("transfer", {
    frame: diagnosticFrame,
    duration: transferredAt - started,
    headersMs: headersAt - started,
    bodyMs: transferredAt - headersAt,
    byteLength: bytes.byteLength,
    resourceTiming,
    status: response.status,
    cacheControl: response.headers.get("cache-control"),
    age: response.headers.get("age"),
    cdnCache:
      response.headers.get("cf-cache-status") ??
      response.headers.get("x-cache"),
  });
  if (bytes.byteLength !== record.byteLength)
    throw new Error("Frame byte size mismatch");
  const digest = await sha256Hex(bytes);
  bookDiagnostics()?.record("sha256", {
    frame: diagnosticFrame,
    duration: performance.now() - transferredAt,
  });
  if (digest !== record.sha256) throw new Error("Frame checksum mismatch");
  if (signal.aborted) throw new Error("Frame request cancelled");
  return bytes;
}

export async function decodeFrameBytes(
  bytes: ArrayBuffer,
  signal: AbortSignal,
  expected: { width: number; height: number } = { width: 1920, height: 1080 }
): Promise<ImageBitmap> {
  if (signal.aborted) throw new Error("Frame request cancelled");
  const started = performance.now();
  const bitmap = await createImageBitmap(new Blob([bytes]));
  bookDiagnostics()?.record("decode", {
    duration: performance.now() - started,
    encodedBytes: bytes.byteLength,
    width: expected.width,
    height: expected.height,
  });
  if (
    bitmap.width !== expected.width ||
    bitmap.height !== expected.height ||
    signal.aborted
  ) {
    bitmap.close();
    throw new Error(
      signal.aborted
        ? "Frame request cancelled"
        : `Frame is not ${expected.width === 1920 ? "Full HD" : `${expected.width}×${expected.height}`}`
    );
  }
  return bitmap;
}
