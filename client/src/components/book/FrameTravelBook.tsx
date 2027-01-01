import type { BookQuality } from "./frames/motionProfile";
import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Link } from "wouter";
import {
  BookOpen,
  Sprout,
  SlidersHorizontal,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Compass,
} from "lucide-react";
import { useCallback } from "react";
import { chapters, chapterProgress } from "./chapters";
import { useAtlasBadges } from "./GameStamp";
import {
  PageCompass,
  chapterQuestion,
  AtlasJourney,
  type PortalStart,
} from "./BookAtlas";
import "./bookAtlas.css";
import { useBookProgress } from "./useBookProgress";
import { readBook, saveBook } from "./persistence";
import { useFrameManifest } from "./frames/useFrameManifest";
import FrameBookPlayer from "./frames/FrameBookPlayer";
import {
  startBookDiagnostics,
  stopBookDiagnostics,
} from "./frames/FrameDiagnostics";
import GestureControls from "./gestures/GestureControls";
import {
  frameBookMediaConfig,
  ORIGINAL_BOOK_MEDIA,
} from "./frames/frameBookMediaConfig";
import { LIBRARY_ZONES, type PresentationScene } from "./frames/presentation";
import type { BookFrameInput } from "./gestures/BookGestureController";
import { trpc } from "@/lib/trpc";
import { forestProgress } from "@shared/hiddenForest";
import { readGuestForest } from "./worlds/forestSave";
import "./book.css";
import "./frames/frames.css";

const AbuDhabiWorld = lazy(() => import("./worlds/AbuDhabiWorld"));

function ForestOpening({
  close,
  error = false,
}: {
  close: () => void;
  error?: boolean;
}) {
  return (
    <div
      className="book-forest-opening"
      role="dialog"
      aria-modal="true"
      aria-label="The Hidden Forest"
      onKeyDown={event => {
        if (event.key === "Escape") close();
        if (event.key === "Tab") event.preventDefault();
      }}
    >
      <span role="status">
        {error ? "The forest could not load." : "Opening The Hidden Forest…"}
      </span>
      <button
        type="button"
        ref={button => button?.focus({ preventScroll: true })}
        onClick={close}
      >
        Back to Book
      </button>
    </div>
  );
}

class ForestEntryBoundary extends Component<
  { children: ReactNode; close: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <ForestOpening close={this.props.close} error />
    ) : (
      this.props.children
    );
  }
}

/** /eco-journey only. Education consumes displayed chapter; it never controls the timeline. */
export default function FrameTravelBook() {
  const education = useBookProgress();
  const badges = useAtlasBadges();
  const [portal, setPortal] = useState<PortalStart | null>(null);
  const [panel, setPanel] = useState<"menu" | "tools" | null>(null);
  const [controlArea, setControlArea] = useState<HTMLDivElement | null>(null);
  const [resting, setResting] = useState(-1);
  const openedBy = useRef<HTMLButtonElement | null>(null);
  const pageLink = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    startBookDiagnostics();
    return stopBookDiagnostics;
  }, []);
  const [attempt, setAttempt] = useState(0);
  const [quality, setQuality] = useState<BookQuality>("motion");
  const mediaConfig = frameBookMediaConfig({
    VITE_BOOK_ASSET_BASE_URL: import.meta.env.VITE_BOOK_ASSET_BASE_URL,
    VITE_BOOK_MEDIA_VERSION: import.meta.env.VITE_BOOK_MEDIA_VERSION,
  });
  const scope = useRef<HTMLElement>(null),
    input = useRef<BookFrameInput | null>(null);
  const [initialChapter] = useState(() =>
    chapters.findIndex(
      c => c.id === new URLSearchParams(location.search).get("chapter")
    )
  );
  const introVersion = import.meta.env.VITE_LIBRARY_MEDIA_VERSION?.trim();
  const introSha = import.meta.env.VITE_LIBRARY_MANIFEST_SHA256?.trim();
  const introEnabled = Boolean(introVersion && introSha);
  const media = useFrameManifest(
    true,
    mediaConfig.baseUrl,
    mediaConfig.version,
    attempt,
    initialChapter,
    introEnabled
      ? {
          baseUrl:
            import.meta.env.VITE_LIBRARY_ASSET_BASE_URL?.trim() ||
            ORIGINAL_BOOK_MEDIA.baseUrl,
          version: introVersion,
          sha256: introSha,
        }
      : undefined,
    true
  );
  const bookStart = media.intro?.manifest.frameCount ?? 0;
  const [scene, setScene] = useState<PresentationScene>(
    introEnabled && initialChapter < 0 ? LIBRARY_ZONES[0] : "book"
  );
  const sceneRef = useRef(scene);
  const [chapter, setChapter] = useState(Math.max(0, initialChapter));
  const [painted, setPainted] = useState(false);
  const [atCover, setAtCover] = useState(true);
  const coverRef = useRef(true);
  const [navigation, setNavigation] = useState<{
    serial: number;
    frame: number;
  }>();
  const [forestOpen, setForestOpen] = useState(false);
  const [forestEntryReady, setForestEntryReady] = useState(false);
  const forestEntry = useRef<HTMLButtonElement>(null);
  const forestEntryReadyRef = useRef(false);
  const forestFrame =
    bookStart + (media.manifest?.chapters[0].restingFrame ?? -1);
  const closeForest = () => {
    setForestOpen(false);
    requestAnimationFrame(() =>
      forestEntry.current?.focus({ preventScroll: true })
    );
  };
  const forestSave = trpc.hiddenForest.mine.useQuery(
    { cacheScope: education.profile },
    {
      enabled: education.student && (forestEntryReady || forestOpen),
      retry: false,
    }
  );
  const forestSeal = education.student
    ? forestSave.data?.legacySeal
    : forestEntryReady && forestProgress(readGuestForest()).legacySeal;
  const [reduced, setReduced] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(q.matches);
    q.addEventListener("change", change);
    return () => q.removeEventListener("change", change);
  }, []);
  const achievement = chapterProgress(education.missions, education.states);
  const active = chapters[chapter];
  const mission = education.missions.find(m => m.slug === active.missionSlug);
  const status = education.states.find(
    s => s.missionId === mission?.id
  )?.status;
  useEffect(() => {
    if (painted && scene === "book")
      saveBook(
        education.profile,
        chapter,
        readBook(education.profile).seenStamps
      );
  }, [education.profile, chapter, painted, scene]);
  const jump = useCallback(
    (index: number) => {
      const frame = media.manifest?.chapters[index]?.restingFrame;
      if (frame !== undefined)
        setNavigation(old => ({
          serial: (old?.serial ?? 0) + 1,
          frame: bookStart + frame,
        }));
    },
    [bookStart, media.manifest]
  );
  const reading = painted && scene === "book" && !atCover;
  const openMap = (button: HTMLButtonElement) => {
    const rect = button.getBoundingClientRect();
    openedBy.current = button;
    setPanel(null);
    setPortal({
      index: chapter,
      x: rect.x + rect.width / 2,
      y: rect.y + rect.height / 2,
    });
  };
  const returnToBook = useCallback(
    (index: number) => {
      setPortal(null);
      if (index !== chapter || resting !== index) jump(index);
      requestAnimationFrame(() => {
        const origin = openedBy.current;
        (index === chapter && origin?.isConnected
          ? origin
          : pageLink.current
        )?.focus({ preventScroll: true });
      });
    },
    [jump, chapter, resting]
  );
  return (
    <>
      <main
        onKeyDown={e => {
          if (e.key === "Escape") setPanel(null);
        }}
        ref={scope}
        inert={forestOpen || !!portal}
        className="travel-book book-continuous atlas-reader"
        data-book-engine="frames"
        id="main-content"
      >
        <a className="book-skip-link" href="#book-content">
          Skip to book content
        </a>
        <header className="book-header">
          <Link href="/" className="book-wordmark">
            <BookOpen size={21} />
            <span>
              THE SEVEN EMIRATES<small>A JOURNEY TO KEEP</small>
            </span>
          </Link>
          <div className="reader-actions">
            <button
              type="button"
              onClick={e => openMap(e.currentTarget)}
              className="reader-map"
              data-book-gesture="mission"
            >
              <Compass size={19} /> UAE map{" "}
              <span>{badges.filter(Boolean).length}/7</span>
            </button>
            <button
              type="button"
              aria-expanded={panel === "tools"}
              aria-controls="reader-tools"
              aria-label="Book controls"
              onClick={() => setPanel(panel === "tools" ? null : "tools")}
            >
              <SlidersHorizontal size={18} />
              <span>Controls</span>
            </button>
            <button
              type="button"
              aria-expanded={panel === "menu"}
              aria-controls="reader-menu"
              onClick={() => setPanel(panel === "menu" ? null : "menu")}
              aria-label="Book menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </header>
        {panel && (
          <div
            className="reader-curtain"
            onClick={() => setPanel(null)}
            aria-hidden="true"
          />
        )}
        <section
          id="reader-menu"
          hidden={panel !== "menu"}
          className="reader-panel"
        >
          <button
            className="panel-x"
            aria-label="Close menu"
            onClick={() => setPanel(null)}
          >
            <X />
          </button>
          <strong>Explore more</strong>
          <nav aria-label="Platform navigation">
            <Link href="/">All Experiences</Link>
            <Link href="/my-journey">
              My travel stamps <span>{achievement.count}/7</span>
            </Link>
            <Link href="/innovation-hub">Projects</Link>
          </nav>
          {reading && (
            <div className="book-chapter-actions">
              <strong>{active.name} · Extra activities</strong>
              {forestEntryReady && chapter === 0 && (
                <>
                  {forestSeal && (
                    <span className="book-forest-seal">
                      <Sprout size={15} /> Abu Dhabi Legacy Seal
                    </span>
                  )}
                  <button
                    ref={forestEntry}
                    className="book-forest-entry"
                    data-book-gesture="world"
                    type="button"
                    onClick={() => {
                      if (input.current?.getFrame() === forestFrame)
                        setForestOpen(true);
                    }}
                  >
                    Enter The Hidden Forest
                  </button>
                  <Link
                    className="book-forest-entry"
                    href="/eco-journey/abu-dhabi-world/mission"
                  >
                    Play the timed mission
                  </Link>
                </>
              )}
              {active.id === "dubai" && (
                <Link
                  className="book-forest-entry"
                  href="/eco-journey/dubai-world/mission"
                >
                  Play Live Grid Shift
                </Link>
              )}
              {education.loading ? (
                <p>Loading optional mission details…</p>
              ) : education.error ? (
                <>
                  <p>
                    Optional missions are unavailable. Every Emirate remains
                    open.
                  </p>
                  <button onClick={education.refresh}>
                    Refresh optional missions
                  </button>
                </>
              ) : !education.student ? (
                <Link
                  href={
                    education.profile !== "guest"
                      ? "/dashboard"
                      : `/login?redirectTo=${encodeURIComponent(`/eco-journey?chapter=${active.id}`)}`
                  }
                >
                  {education.profile !== "guest"
                    ? "My account"
                    : "Sign in for optional missions"}
                </Link>
              ) : mission ? (
                <>
                  <p>Mission status: {status ?? "Not started"}</p>
                  <Link data-book-gesture="mission" href={active.route}>
                    View optional challenge
                  </Link>
                </>
              ) : (
                <p>This optional challenge has not been published yet.</p>
              )}
              {achievement.completed[chapter] && (
                <p
                  className="book-earned-achievement"
                  aria-label={`${active.name} stamp collected`}
                >
                  Mission stamp earned
                </p>
              )}
            </div>
          )}
        </section>
        <section
          id="reader-tools"
          hidden={panel !== "tools"}
          className="reader-panel"
        >
          <button
            className="panel-x"
            aria-label="Close controls"
            onClick={() => setPanel(null)}
          >
            <X />
          </button>
          <strong>Book controls</strong>
          <div ref={setControlArea} />
          <GestureControls
            scope={scope}
            input={input}
            scene={scene}
            suspended={forestOpen || !!portal}
          />
        </section>
        <div className="book-stage-wrap" id="book-content" inert={!!panel}>
          <div className="reader-spread" data-open={reading}>
            <div className="reader-copy" key={reading ? active.id : "intro"}>
              <div className="reader-kicker">
                {reading
                  ? "Chapter " + String(chapter + 1).padStart(2, "0") + " / 07"
                  : "The school library"}
              </div>
              <h1>{reading ? active.name : "The Seven Emirates"}</h1>
              <p>
                {reading
                  ? chapterQuestion(chapter)
                  : "Open the pop-up book. Follow the compass on each page to discover a mission on the UAE map."}
              </p>
              {reading ? (
                <button
                  type="button"
                  className="reader-hint"
                  ref={pageLink}
                  onClick={e => openMap(e.currentTarget)}
                  data-book-gesture="mission"
                >
                  <Compass size={23} />
                  {badges[chapter] ? "Revisit on map" : "Follow the compass"}
                </button>
              ) : (
                <button
                  className="reader-start"
                  onClick={() => jump(0)}
                  disabled={!media.manifest}
                  data-book-gesture="chapter"
                >
                  Open the book <ArrowRight size={20} />
                </button>
              )}
              {reading && (
                <div className="reader-turn">
                  <button
                    aria-label="Previous chapter"
                    data-book-gesture="chapter"
                    onClick={() => jump((chapter + 6) % 7)}
                  >
                    <ChevronLeft />
                  </button>
                  <span>Drag to turn</span>
                  <button
                    aria-label="Next chapter"
                    data-book-gesture="chapter"
                    onClick={() => jump((chapter + 1) % 7)}
                  >
                    <ChevronRight />
                  </button>
                </div>
              )}
            </div>
            <section
              className="book-stage"
              aria-label="Continuous Seven Emirates travel book"
            >
              {media.manifest ? (
                <FrameBookPlayer
                  manifest={media.manifest}
                  motion={quality === "motion" ? media.motion : undefined}
                  initialMotion={media.motion}
                  quality={
                    media.motion
                      ? {
                          value: quality,
                          set: setQuality,
                          motionHeight: media.motion.manifest.height,
                        }
                      : undefined
                  }
                  baseUrl={media.baseUrl}
                  chapter={chapter}
                  reduced={reduced}
                  interactive={!forestOpen && !portal}
                  controlArea={controlArea}
                  intro={media.intro}
                  initialFrame={media.initialFrame}
                  seedFrame={media.initialFrame}
                  firstFrameUrl={media.firstFrameUrl}
                  initialFrameBytes={media.initialFrameBytes}
                  navigation={navigation}
                  followChapterProp={false}
                  gestureInput={input}
                  onChapter={id => {
                    const index = chapters.findIndex(c => c.id === id);
                    if (index >= 0) setChapter(index);
                  }}
                  onSettledFrame={frame => {
                    setResting(
                      frame === null
                        ? -1
                        : media.manifest!.chapters.findIndex(
                            c => bookStart + c.restingFrame === frame
                          )
                    );
                    const settled = frame === forestFrame;
                    if (settled === forestEntryReadyRef.current) return;
                    forestEntryReadyRef.current = settled;
                    setForestEntryReady(settled);
                  }}
                  onFrameDisplayed={(frame, currentScene) => {
                    if (currentScene !== sceneRef.current) {
                      sceneRef.current = currentScene;
                      setScene(currentScene);
                    }
                    const next = frame <= bookStart;
                    if (next !== coverRef.current) {
                      coverRef.current = next;
                      setAtCover(next);
                    }
                  }}
                  onReady={() => setPainted(true)}
                  onFallback={() => {}}
                />
              ) : (
                <div className="book-original-loading" role="status">
                  {media.error ? (
                    <>
                      <p>{media.error}</p>
                      <button
                        type="button"
                        onClick={() => setAttempt(n => n + 1)}
                      >
                        Retry journey
                      </button>
                    </>
                  ) : (
                    <p>Loading journey frames…</p>
                  )}
                </div>
              )}
              {reading && resting === chapter && (
                <PageCompass
                  key={chapter}
                  index={chapter}
                  earned={badges[chapter]}
                  open={openMap}
                />
              )}
            </section>
          </div>
          <nav
            className="book-compact-chapters"
            aria-label="Jump to any Emirate"
          >
            {chapters.map((c, i) => (
              <button
                disabled={!media.manifest}
                key={c.id}
                type="button"
                data-book-gesture="chapter"
                aria-current={reading && chapter === i ? "page" : undefined}
                onClick={() => jump(i)}
              >
                <img
                  alt=""
                  src={"/games/seven-emirates/media/model" + i + ".webp"}
                  draggable={false}
                />
                <span>{c.name}</span>
                {badges[i] && (
                  <b aria-label={c.name + " game stamp earned"}>
                    <Check size={13} strokeWidth={3} />
                  </b>
                )}
              </button>
            ))}
          </nav>
        </div>
      </main>
      {portal && <AtlasJourney start={portal} close={returnToBook} />}
      {forestOpen && (
        <ForestEntryBoundary close={closeForest}>
          <Suspense fallback={<ForestOpening close={closeForest} />}>
            <AbuDhabiWorld onBack={closeForest} />
          </Suspense>
        </ForestEntryBoundary>
      )}
    </>
  );
}
