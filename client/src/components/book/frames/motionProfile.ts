import { loadFrameBytes, sha256Hex } from "./manifest";
import type { FrameRecord } from "./contracts";

export const MOTION_SIZE = { width: 1280, height: 720 } as const;
export const LIGHT_MOTION_SIZE = { width: 960, height: 540 } as const;
export type BookQuality = "full" | "motion";
export type MotionSize = typeof MOTION_SIZE | typeof LIGHT_MOTION_SIZE;
export type MotionFrame = Pick<
  FrameRecord,
  "index" | "url" | "byteLength" | "sha256"
> &
  MotionSize;
type Release = {
  sourceVersion: string;
  sourceManifestSha256: string;
  frames: MotionFrame[];
};
export type MotionSource = {
  version: string;
  sha256: string;
  frames: readonly FrameRecord[];
};

type MotionManifest = MotionSize & {
  schemaVersion: 1;
  profile: "motion-720p" | "motion-540p";
  releases: { book: Release; library?: Release };
};

export interface MotionMedia {
  manifest: MotionManifest;
  baseUrl: string;
}

function validateRelease(
  release: Release | undefined,
  source: MotionSource,
  size: MotionSize
) {
  if (
    release?.sourceVersion !== source.version ||
    release.sourceManifestSha256 !== source.sha256 ||
    !Array.isArray(release.frames) ||
    release.frames.length !== source.frames.length
  )
    throw new Error("Motion profile is for a different source release");
  release.frames.forEach((frame, index) => {
    if (
      frame?.index !== index ||
      frame.url !== `${source.version}/${source.frames[index].url}` ||
      frame.width !== size.width ||
      frame.height !== size.height ||
      !Number.isSafeInteger(frame.byteLength) ||
      frame.byteLength <= 0 ||
      !/^[a-f0-9]{64}$/.test(frame.sha256)
    )
      throw new Error(`Invalid motion frame ${index}`);
  });
}

export async function loadMotionMedia(
  url: string,
  digest: string,
  book: MotionSource,
  library: MotionSource | undefined,
  signal: AbortSignal
): Promise<MotionMedia> {
  const location = new URL(url, window.location.origin);
  if (
    location.username ||
    location.password ||
    location.search ||
    location.hash ||
    (location.protocol !== "https:" &&
      location.origin !== window.location.origin)
  ) {
    throw new Error("Invalid motion profile URL");
  }
  const version = `motion-${digest.slice(0, 16)}`;
  if (
    !/^[a-f0-9]{64}$/.test(digest) ||
    !location.pathname.endsWith(`/${version}/manifest.json`)
  ) {
    throw new Error(
      "Motion profile requires an immutable manifest URL and SHA-256"
    );
  }
  const response = await fetch(location, {
    credentials: "omit",
    signal,
    cache: "force-cache",
  });
  if (!response.ok)
    throw new Error(`Motion manifest request failed (${response.status})`);
  const bytes = await response.arrayBuffer();
  if ((await sha256Hex(bytes)) !== digest)
    throw new Error("Motion manifest checksum mismatch");
  signal.throwIfAborted();
  const manifest = JSON.parse(
    new TextDecoder().decode(bytes)
  ) as MotionManifest | null;
  const size =
    manifest?.profile === "motion-540p"
      ? LIGHT_MOTION_SIZE
      : manifest?.profile === "motion-720p"
        ? MOTION_SIZE
        : null;
  if (
    manifest?.schemaVersion !== 1 ||
    !size ||
    manifest.width !== size.width ||
    manifest.height !== size.height
  )
    throw new Error("Invalid motion profile");
  validateRelease(manifest.releases?.book, book, size);
  if (library && manifest.releases.library)
    validateRelease(manifest.releases.library, library, size);
  return { manifest, baseUrl: new URL(".", location).href };
}

export function motionFrameTransport(media: MotionMedia, bookStart: number) {
  const { book, library } = media.manifest.releases;
  const find = (frame: number) =>
    frame < bookStart ? library?.frames[frame] : book.frames[frame - bookStart];
  return {
    size: (frame: number) => find(frame) ?? { width: 1920, height: 1080 },
    load: (frame: number, signal: AbortSignal, foreground: boolean) => {
      const isBook = frame >= bookStart;
      const release = isBook ? book : library;
      return (
        release &&
        loadFrameBytes(
          release,
          isBook ? frame - bookStart : frame,
          media.baseUrl,
          signal,
          foreground ? "high" : "low",
          frame,
          "force-cache"
        )
      );
    },
  };
}
