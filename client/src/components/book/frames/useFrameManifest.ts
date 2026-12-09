import { useEffect, useState } from "react";
import type { FrameManifest } from "./contracts";
import { loadFrameBytes, sha256Hex, validateFrameManifest } from "./manifest";
import { bookDiagnostics } from "./FrameDiagnostics";
import {
  loadMotionMedia,
  motionFrameTransport,
  type MotionMedia,
} from "./motionProfile";
import {
  BUNDLED_MOTION_PATH,
  BUNDLED_MOTION_SHA256,
  BUNDLED_SOURCES,
} from "./bundledMotion";
import { resolveAssetLocation } from "./assetLocation";
import {
  framePresentation,
  validateLibraryManifest,
  type LibraryMedia,
} from "./presentation";

export function useFrameManifest(
  enabled: boolean,
  configuredBase: string | undefined,
  version?: string,
  attempt = 0,
  chapterIndex = -1,
  introConfig?: { baseUrl: string; version: string; sha256: string },
  playMotion = false
) {
  const [result, setResult] = useState<{
    manifest: FrameManifest | null;
    baseUrl: string;
    error: string | null;
    initialFrameBytes?: ArrayBuffer;
    firstFrameUrl?: string;
    intro?: LibraryMedia;
    initialFrame?: number;
    motion?: MotionMedia;
  }>({ manifest: null, baseUrl: "", error: null });
  const introBase = introConfig?.baseUrl;
  const introVersion = introConfig?.version;
  const introSha = introConfig?.sha256;
  useEffect(() => {
    if (!enabled || !configuredBase) return;
    const abort = new AbortController();
    let timedOut = false;
    let firstFrameUrl: string | undefined;
    const timeout = window.setTimeout(() => {
      timedOut = true;
      abort.abort();
    }, 30000);
    const run = async () => {
      const { baseUrl, manifestUrl } = resolveAssetLocation(
        configuredBase,
        window.location.origin,
        version
      );
      const fetchManifest = async (url: string) => {
        const response = await fetch(url, {
          signal: abort.signal,
          credentials: "omit",
        });
        if (!response.ok)
          throw new Error(`Manifest request failed (${response.status})`);
        return response;
      };
      const sourceManifest = async (
        url: string,
        bundled: { version: string; sha256: string },
        expectedDigest?: string
      ) => {
        if (
          playMotion &&
          new URL(url).pathname.endsWith(`/${bundled.version}/manifest.json`) &&
          (!expectedDigest || expectedDigest === bundled.sha256)
        ) {
          try {
            const bytes = await (
              await fetchManifest(
                `${BUNDLED_MOTION_PATH}/source/${bundled.version}.json`
              )
            ).arrayBuffer();
            if ((await sha256Hex(bytes)) === bundled.sha256) return bytes;
          } catch {
            abort.signal.throwIfAborted();
          }
        }
        return (await fetchManifest(url)).arrayBuffer();
      };
      const loadIntro = async () => {
        if (!introBase || !introVersion || !introSha) return undefined;
        const location = resolveAssetLocation(
          introBase,
          window.location.origin,
          introVersion
        );
        const bytes = await sourceManifest(
          location.manifestUrl,
          BUNDLED_SOURCES.library,
          introSha
        );
        const hash = await sha256Hex(bytes);
        if (hash !== introSha)
          throw new Error("School library manifest checksum mismatch");
        return {
          baseUrl: location.baseUrl,
          manifest: validateLibraryManifest(
            JSON.parse(new TextDecoder().decode(bytes)),
            introVersion
          ),
        };
      };
      const [{ manifest, manifestSha256 }, { intro, entrance }] =
        await Promise.all([
          sourceManifest(manifestUrl, BUNDLED_SOURCES.book).then(
            async bytes => {
              return {
                manifest: validateFrameManifest(
                  JSON.parse(new TextDecoder().decode(bytes))
                ),
                manifestSha256: await sha256Hex(bytes),
              };
            }
          ),
          loadIntro().then(async intro => ({
            intro,
            entrance:
              !playMotion && intro && chapterIndex < 0
                ? await loadFrameBytes(
                    intro.manifest,
                    0,
                    intro.baseUrl,
                    abort.signal
                  )
                : undefined,
          })),
        ]);
      if (version && manifest.mediaVersion !== version)
        throw new Error("Manifest media version mismatch");
      const presentation = framePresentation(manifest, baseUrl, intro);
      const chapter = manifest.chapters[chapterIndex];
      const initialFrame = chapter
        ? presentation.toGlobalBookFrame(chapter.restingFrame)
        : 0;
      // Start from the configured motion image without requesting the Full HD version.
      let motion: MotionMedia | undefined;
      let motionEntrance: ArrayBuffer | undefined;
      if (playMotion) {
        const hostedUrl = import.meta.env.VITE_BOOK_MOTION_MANIFEST_URL?.trim();
        const hostedDigest =
          import.meta.env.VITE_BOOK_MOTION_MANIFEST_SHA256?.trim();
        const bundledUrl = `${BUNDLED_MOTION_PATH}/manifest.json`;
        const sources =
          hostedUrl && hostedDigest
            ? [
                { url: hostedUrl, digest: hostedDigest },
                { url: bundledUrl, digest: BUNDLED_MOTION_SHA256 },
              ]
            : [{ url: bundledUrl, digest: BUNDLED_MOTION_SHA256 }];
        const bookSource = {
          version: manifest.mediaVersion,
          sha256: manifestSha256,
          frames: manifest.frames,
        };
        const librarySource =
          intro && introSha
            ? {
                version: intro.manifest.mediaVersion,
                sha256: introSha,
                frames: intro.manifest.frames,
              }
            : undefined;
        for (const source of sources) {
          abort.signal.throwIfAborted();
          try {
            const loaded = await loadMotionMedia(
              source.url,
              source.digest,
              bookSource,
              librarySource,
              abort.signal
            );
            motionEntrance = await motionFrameTransport(
              loaded,
              presentation.bookStart
            ).load(initialFrame, abort.signal, true);
            motion = loaded;
            break;
          } catch {
            bookDiagnostics()?.record("motionProfileFallback");
          }
        }
      }
      const initialFrameBytes =
        motionEntrance ??
        entrance ??
        (await presentation.load(initialFrame, abort.signal, true));
      if (!abort.signal.aborted) {
        firstFrameUrl = URL.createObjectURL(new Blob([initialFrameBytes]));
        setResult({
          manifest,
          baseUrl,
          error: null,
          initialFrameBytes,
          firstFrameUrl,
          intro,
          initialFrame,
          motion,
        });
      }
    };
    void run()
      .catch(error => {
        if (!abort.signal.aborted || timedOut)
          setResult({
            manifest: null,
            baseUrl: "",
            error: timedOut
              ? "Frame media initialization timed out"
              : error instanceof Error
                ? error.message
                : "Frame media unavailable",
          });
      })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      window.clearTimeout(timeout);
      abort.abort();
      if (firstFrameUrl) URL.revokeObjectURL(firstFrameUrl);
    };
  }, [
    enabled,
    configuredBase,
    version,
    attempt,
    chapterIndex,
    introBase,
    introVersion,
    introSha,
    playMotion,
  ]);
  return result;
}
