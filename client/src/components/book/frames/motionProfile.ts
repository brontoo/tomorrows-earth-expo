import { loadFrameBytes, sha256Hex } from "./manifest";
import type { FrameRecord } from "./contracts";

export const MOTION_SIZE = { width: 1280, height: 720 } as const;
export type BookQuality = "auto" | "full" | "motion";
export type MotionFrame = Pick<
  FrameRecord,
  "index" | "url" | "byteLength" | "sha256"
> &
  typeof MOTION_SIZE;
type Release = {
  sourceVersion: string;
  sourceManifestSha256: string;
  frames: MotionFrame[];
};
type Source = {
  version: string;
  sha256: string;
  frames: readonly FrameRecord[];
};

type MotionManifest = typeof MOTION_SIZE & {
  schemaVersion: 1;
  profile: "motion-720p";
  releases: { book: Release; library?: Release };
};

export interface MotionMedia {
  manifest: MotionManifest;
  baseUrl: string;
}

function validateRelease(release: Release | undefined, source: Source) {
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
      frame.width !== MOTION_SIZE.width ||
      frame.height !== MOTION_SIZE.height ||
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
  book: Source,
  library: Source | undefined,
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
  const response = await fetch(location, { credentials: "omit", signal });
  if (!response.ok)
    throw new Error(`Motion manifest request failed (${response.status})`);
  const bytes = await response.arrayBuffer();
  if ((await sha256Hex(bytes)) !== digest)
    throw new Error("Motion manifest checksum mismatch");
  signal.throwIfAborted();
  const manifest = JSON.parse(
    new TextDecoder().decode(bytes)
  ) as MotionManifest | null;
  if (
    manifest?.schemaVersion !== 1 ||
    manifest.profile !== "motion-720p" ||
    manifest.width !== MOTION_SIZE.width ||
    manifest.height !== MOTION_SIZE.height
  )
    throw new Error("Invalid motion profile");
  validateRelease(manifest.releases?.book, book);
  if (library && manifest.releases.library)
    validateRelease(manifest.releases.library, library);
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
          frame
        )
      );
    },
  };
}
