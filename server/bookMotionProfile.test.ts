import { afterEach, describe, expect, it, vi } from "vitest";
import {
  loadMotionMedia,
  motionFrameTransport,
  MOTION_SIZE,
} from "../client/src/components/book/frames/motionProfile";
import {
  decodeFrameBytes,
  sha256Hex,
} from "../client/src/components/book/frames/manifest";

afterEach(() => vi.unstubAllGlobals());

describe("Immutable motion profile", () => {
  async function setup() {
    vi.stubGlobal("window", { location: { origin: "https://book.example" } });
    const data = new TextEncoder().encode("verified 720p example");
    const sha256 = await sha256Hex(data.buffer);
    const book = {
      version: "book-source",
      sha256: "a".repeat(64),
      frames: [
        {
          index: 0,
          url: "frames/0.webp",
          width: 1920 as const,
          height: 1080 as const,
          byteLength: 32,
          sha256: "b".repeat(64),
          source: { videoId: "book", frameIndex: 0, timestampSeconds: 0 },
        },
      ],
    };
    const manifest = {
      schemaVersion: 1,
      profile: "motion-720p",
      ...MOTION_SIZE,
      releases: {
        book: {
          sourceVersion: book.version,
          sourceManifestSha256: book.sha256,
          frames: [
            {
              index: 0,
              url: "book-source/frames/0.webp",
              ...MOTION_SIZE,
              byteLength: data.length,
              sha256,
            },
          ],
        },
      },
    };
    async function load(expectedDigest?: string) {
      const bytes = new TextEncoder().encode(JSON.stringify(manifest));
      const digest = expectedDigest ?? (await sha256Hex(bytes.buffer));
      vi.stubGlobal(
        "fetch",
        vi.fn(async (location: URL) => {
          if (location.pathname.endsWith("manifest.json"))
            return new Response(bytes);
          return new Response(data);
        })
      );
      return loadMotionMedia(
        `https://media.example/motion-${digest.slice(0, 16)}/manifest.json`,
        digest,
        book,
        undefined,
        new AbortController().signal
      );
    }
    return { book, manifest, load };
  }

  it("matches the source index, validates bytes, and selects 720p on the book segment only", async () => {
    const { load } = await setup();
    const motion = motionFrameTransport(await load(), 3);
    expect(motion.load(2, new AbortController().signal, true)).toBeUndefined();
    expect(motion.size(2)).toEqual({ width: 1920, height: 1080 });
    expect(motion.size(3)).toMatchObject(MOTION_SIZE);
    const bytes = await motion.load(3, new AbortController().signal, true);
    expect(bytes?.byteLength).toBeGreaterThan(0);

    const close = vi.fn();
    vi.stubGlobal(
      "createImageBitmap",
      vi.fn(async () => ({ ...MOTION_SIZE, close }))
    );
    await expect(
      decodeFrameBytes(bytes!, new AbortController().signal, MOTION_SIZE)
    ).resolves.toMatchObject(MOTION_SIZE);
    await expect(
      decodeFrameBytes(bytes!, new AbortController().signal)
    ).rejects.toThrow("Full HD");
    expect(close).toHaveBeenCalledOnce();
  });

  it("rejects a manifest before use if its digest or source identity differs", async () => {
    const { manifest, load } = await setup();
    await expect(load("c".repeat(64))).rejects.toThrow("checksum");
    manifest.releases.book.sourceManifestSha256 = "d".repeat(64);
    await expect(load()).rejects.toThrow("different source");
  });

  it("rejects an out-of-sequence frame in a correctly hashed release", async () => {
    const { manifest, load } = await setup();
    manifest.releases.book.frames[0].url =
      "book-source/frames/not-the-source-position.webp";
    await expect(load()).rejects.toThrow("Invalid motion frame");
  });
});
