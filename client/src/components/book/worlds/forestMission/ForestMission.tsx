import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Clock3,
  Compass,
  Flag,
  Grab,
  Leaf,
  Mouse,
  Pause,
  RotateCcw,
  Scissors,
  Settings2,
  Shovel,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";
import { Link } from "wouter";
import {
  advance,
  canReach,
  forestHealth,
  initial,
  liveCombo,
  remaining,
  START,
  stations,
  type Command,
  type Position,
} from "./mission";
import { mountMissionScene } from "./scene";
import { initialQuality, type Quality } from "./quality";
import "./forest-mission.css";

const reducedQuery = "(prefers-reduced-motion: reduce)";
const walkKeys = /^(Key[WASD]|Arrow(?:Up|Down|Left|Right))$/;
// The field depot issues one tool per kind of repair work.
const depotTools = [
  { kind: "runoff", label: "Pipe wrench", Icon: Wrench },
  { kind: "litter", label: "Litter picker", Icon: Grab },
  { kind: "turtle", label: "Safety scissors", Icon: Scissors },
  { kind: "plant", label: "Shovel", Icon: Shovel },
  { kind: "habitat", label: "Marker flags", Icon: Flag },
] as const;
function format(ms: number) {
  const s = Math.ceil(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export default function ForestMission() {
  const host = useRef<HTMLDivElement>(null),
    markerElements = useRef<(HTMLButtonElement | null)[]>([]);
  const scene = useRef<ReturnType<typeof mountMissionScene> | null>(null);
  const cached = useRef(initial());
  const toastTimeout = useRef<number | undefined>(undefined);
  const [mission, setMission] = useState(cached.current);
  const [now, setNow] = useState(0);
  const [position, setPosition] = useState(START);
  const [kayak, setKayak] = useState({ near: false, boarded: false, canBeach: false });
  const [quality, setQuality] = useState<Quality>(() =>
    initialQuality(matchMedia("(pointer: coarse)").matches)
  );
  const [reduced, setReduced] = useState(
    () => matchMedia(reducedQuery).matches
  );
  const [issue, setIssue] = useState("");
  const [available, setAvailable] = useState(false);
  const [review, setReview] = useState(false);
  const [toast, setToast] = useState(false);
  const [movement, setMovement] = useState(false);
  const settings = useRef({ quality, reduced, movement });
  settings.current = { quality, reduced, movement };
  const focusTarget = useRef<HTMLButtonElement>(null),
    stageFocus = useRef<HTMLElement>(null);
  const noticeFocus = useRef<HTMLButtonElement>(null);
  const current = stations[mission.fixed];
  const near = Boolean(
    current && canReach(position, current.id) && !kayak.boarded
  );
  const hasClue = near && mission.found > mission.fixed;
  const health = forestHealth(mission);
  const grade =
    health >= 97
      ? "Thriving"
      : health >= 64
        ? "Wildlife returning"
        : health >= 36
          ? "Recovering"
          : "Stressed";
  function send(command: Command) {
    const next = advance(cached.current, command);
    if (next !== cached.current) {
      cached.current = next;
      setMission(next);
    }
    setNow(command.now);
  }
  function interact() {
    const s = cached.current,
      loc = scene.current?.position();
    if (!loc || s.phase !== "active") return;
    send({
      type: s.found > s.fixed ? "repair" : "inspect",
      station: s.fixed,
      position: loc,
      now: performance.now(),
    });
  }
  const dispatch = useRef({ send, interact });
  dispatch.current = { send, interact };
  const nearRef = useRef(() => near);
  nearRef.current = () =>
    Boolean(
      stations[cached.current.fixed] &&
        canReach(scene.current?.position() ?? START, cached.current.fixed) &&
        !scene.current?.kayak.boarded()
    );
  useEffect(() => {
    if (!host.current) return;
    try {
      scene.current = mountMissionScene(host.current, {
        getFixed: () => cached.current.fixed,
        getQuality: () => settings.current.quality,
        motionReduced: () => settings.current.reduced,
        canMove: () =>
          cached.current.phase === "active" && settings.current.movement,
        isFinished: () => cached.current.phase === "restored",
        isActive: () => cached.current.phase === "active",
        stationElements: markerElements.current,
        onPosition(next: Position) {
          setPosition(next);
          const k = scene.current?.kayak;
          if (k)
            setKayak({
              near: k.near(),
              boarded: k.boarded(),
              canBeach: k.canBeach(),
            });
        },
        onIssue: msg => {
          setIssue(msg);
          if (msg.startsWith("3D graphics")) {
            setAvailable(false);
            dispatch.current.send({ type: "pause", now: performance.now() });
          }
        },
      });
      setAvailable(true);
    } catch {
      setIssue(
        "This browser could not open the 3D world. Try a browser or device with WebGL enabled."
      );
    }
    function clear() {
      scene.current?.clearKeys();
    }
    function background() {
      clear();
      if (document.hidden)
        dispatch.current.send({ type: "pause", now: performance.now() });
    }
    function keyDown(e: KeyboardEvent) {
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.target instanceof HTMLSelectElement ||
        e.target instanceof HTMLInputElement
      )
        return;
      if (
        e.code === "Escape" &&
        !e.repeat &&
        (cached.current.phase === "active" || cached.current.phase === "paused")
      ) {
        e.preventDefault();
        if (!e.repeat)
          dispatch.current.send({
            type: cached.current.phase === "active" ? "pause" : "resume",
            now: performance.now(),
          });
        return;
      }
      if (cached.current.phase !== "active") return;
      if (walkKeys.test(e.code)) {
        e.preventDefault();
        scene.current?.setKey(e.code, true);
      }
      if (e.code === "KeyE" && !e.repeat) {
        e.preventDefault();
        const k = scene.current?.kayak,
          s = cached.current;
        if (
          s.phase === "active" &&
          k &&
          (k.boarded() || (!k.boarded() && k.near() && !nearRef.current()))
        )
          k.toggle();
        else dispatch.current.interact();
      }
      if (e.code === "KeyQ" || e.code === "KeyR")
        scene.current?.rotate(e.code === "KeyQ" ? 0.09 : -0.09);
    }
    function keyUp(e: KeyboardEvent) {
      scene.current?.setKey(e.code, false);
    }
    const reduce = matchMedia(reducedQuery),
      update = () => setReduced(reduce.matches);
    reduce.addEventListener("change", update);
    document.addEventListener("keydown", keyDown);
    document.addEventListener("keyup", keyUp);
    document.addEventListener("visibilitychange", background);
    window.addEventListener("blur", clear);
    return () => {
      scene.current?.dispose();
      scene.current = null;
      reduce.removeEventListener("change", update);
      document.removeEventListener("keydown", keyDown);
      document.removeEventListener("keyup", keyUp);
      document.removeEventListener("visibilitychange", background);
      window.removeEventListener("blur", clear);
    };
  }, []);
  useEffect(() => {
    if (mission.phase !== "active") return;
    const interval = window.setInterval(
      () => dispatch.current.send({ type: "tick", now: performance.now() }),
      180
    );
    return () => window.clearInterval(interval);
  }, [mission.phase]);
  useEffect(() => {
    if (mission.phase === "active") {
      setMovement(true);
      stageFocus.current?.focus({ preventScroll: true });
    } else {
      setMovement(false);
      scene.current?.clearKeys();
      focusTarget.current?.focus({ preventScroll: true });
    }
    if (mission.phase === "expired") {
      setReview(true);
      return;
    }
    if (mission.phase !== "restored") return;
    const timeout = window.setTimeout(
      () => setReview(true),
      reduced ? 0 : 3900
    );
    return () => window.clearTimeout(timeout);
  }, [mission.phase, reduced]);
  useEffect(() => {
    if (review) focusTarget.current?.focus({ preventScroll: true });
  }, [review]);
  useEffect(() => {
    if (mission.notice?.type === "discovery")
      noticeFocus.current?.focus({ preventScroll: true });
    if (mission.notice?.type === "repair" && mission.phase === "active")
      stageFocus.current?.focus({ preventScroll: true });
  }, [mission.notice, mission.phase]);
  useEffect(() => {
    if (mission.notice?.type !== "repair") {
      setToast(false);
      return;
    }
    setToast(true);
    toastTimeout.current = window.setTimeout(() => setToast(false), 4600);
    return () => window.clearTimeout(toastTimeout.current);
  }, [mission.notice]);
  function restart() {
    setReview(false);
    const next = initial();
    cached.current = next;
    setMission(next);
    setNow(0);
    scene.current?.reset();
  }
  function toggle() {
    if (!available) return;
    send({
      type:
        mission.phase === "brief"
          ? "start"
          : mission.phase === "paused"
            ? "resume"
            : "pause",
      now: performance.now(),
    });
  }

  const showSummary =
    (mission.phase === "expired" || mission.phase === "restored") && review;
  const discoveryNotice =
    mission.notice?.type === "discovery"
      ? stations[mission.notice.station]
      : null;
  const repairNotice =
    mission.notice?.type === "repair" ? stations[mission.notice.station] : null;
  const movementButtons = [
    { label: "Move left", code: "ArrowLeft", Icon: ArrowLeft },
    { label: "Move forward", code: "ArrowUp", Icon: ArrowUp },
    { label: "Move back", code: "ArrowDown", Icon: ArrowDown },
    { label: "Move right", code: "ArrowRight", Icon: ArrowRight },
  ];
  return (
    <main
      className={`forest-mission phase-${mission.phase}`}
      lang="en"
      aria-label="The Hidden Forest mission"
      data-phase={mission.phase}
      data-repairs={mission.fixed}
      data-player-x={position.x.toFixed(2)}
      data-player-z={position.z.toFixed(2)}
    >
      <div ref={host} className="fm-canvas" aria-hidden="true" />
      <div className="fm-shade" aria-hidden="true" />
      <div className="fm-frame" aria-hidden="true" />
      <header className="fm-header">
        <div className="fm-title">
          <div className="fm-crumb">
            <BookOpen size={17} /> The Seven Emirates <span /> Abu Dhabi{" "}
            <span /> Mission 01
          </div>
          <h1>The Hidden Forest</h1>
          <p>Find the damage. Restore the creek.</p>
          <span
            data-testid="last-tide-visual-build"
            title="The Last Tide — Stage 5 original Three.js character with joint-driven walking, seating and paddling"
            style={{
              display: "inline-block",
              marginTop: 8,
              padding: "4px 9px",
              border: "1px solid rgba(244, 215, 151, 0.55)",
              borderRadius: 4,
              background: "rgba(24, 55, 45, 0.65)",
              color: "#f4dfa9",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.12em",
            }}
          >
            THE LAST TIDE · PROCEDURAL EXPLORER 05
          </span>
        </div>
        <div className="fm-stats" aria-label="Mission statistics">
          <div className="fm-stat fm-time" data-testid="forest-timer">
            <Clock3 />
            <div>
              <small>Time left</small>
              <strong>{format(remaining(mission, now))}</strong>
            </div>
          </div>
          <div className="fm-stat">
            <Sparkles />
            <div>
              <small>Score</small>
              <strong>{mission.score.toLocaleString("en-US")}</strong>
            </div>
          </div>
          <div className="fm-stat">
            <Zap />
            <div>
              <small>Combo</small>
              <strong>×{liveCombo(mission, now)}</strong>
            </div>
          </div>
          <button
            type="button"
            className="fm-icon"
            onClick={toggle}
            disabled={mission.phase !== "active"}
            aria-label="Pause and settings"
            title="Pause and settings"
          >
            <Pause size={19} />
          </button>
        </div>
      </header>
      <aside className="fm-progress" aria-label="Restoration progress">
        <div>
          <span>
            <BookOpen size={16} /> Discoveries
          </span>
          <strong>
            {mission.found} <small>/ 12</small>
          </strong>
        </div>
        <div className="fm-ticks" aria-hidden="true">
          {stations.map(s => (
            <i
              key={s.id}
              data-found={s.id < mission.found}
              data-fixed={s.id < mission.fixed}
            />
          ))}
        </div>
        <div className="fm-health">
          <span>
            <Leaf size={16} /> Forest health
          </span>
          <b className={health >= 36 ? "fm-greener" : ""}>
            {grade} · {health}%
          </b>
        </div>
        <progress max={100} value={health} aria-label="Forest health" />
      </aside>
      {mission.phase === "active" && (
        <aside
          className="fm-depot"
          aria-label="Tool depot"
          data-testid="forest-depot"
        >
          <span className="fm-depot-title">
            <Shovel size={15} /> Tool depot
          </span>
          <ul>
            {depotTools.map(({ kind, label, Icon }) => {
              const wanted = current?.kind === kind;
              return (
                <li
                  key={kind}
                  data-active={wanted}
                  data-equipped={wanted && near}
                >
                  <Icon size={15} />
                  <span>{label}</span>
                  <b>{wanted ? (near ? "Equipped" : "Needed") : ""}</b>
                </li>
              );
            })}
          </ul>
        </aside>
      )}
      <div className="fm-stations" aria-hidden="true">
        {stations.map(st => (
          <button
            key={st.id}
            ref={el => {
              markerElements.current[st.id] = el;
            }}
            type="button"
            tabIndex={-1}
            onClick={() => st.id === current?.id && near && interact()}
            data-active={st.id === current?.id}
            data-fixed={st.id < mission.fixed}
            data-near={st.id === current?.id && near}
          >
            <b>{String(st.id + 1).padStart(2, "0")}</b>
            <span>
              {st.id === current?.id || st.id < mission.fixed ? st.name : ""}
            </span>
          </button>
        ))}
      </div>
      {issue && (
        <div className="fm-issue" role="status">
          {issue}
        </div>
      )}
      <section
        className="fm-bottom"
        ref={stageFocus}
        tabIndex={-1}
        aria-label="Mission controls"
      >
        <div className="fm-help">
          <div className="fm-keyboard">
            <span>
              <kbd>WASD</kbd> Move
            </span>
            <span>
              <Mouse size={17} /> Drag or Q/R to look
            </span>
            <span>
              <kbd>E</kbd> Interact
            </span>
          </div>
          <div className="fm-touch" aria-label="Movement">
            {movementButtons.map(({ label, code, Icon }) => (
              <button
                key={code}
                type="button"
                aria-label={label}
                onPointerDown={e => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  scene.current?.setKey(code, true);
                }}
                onPointerUp={() => scene.current?.setKey(code, false)}
                onPointerCancel={() => scene.current?.setKey(code, false)}
                onLostPointerCapture={() => scene.current?.setKey(code, false)}
              >
                <Icon size={19} />
              </button>
            ))}
          </div>
        </div>
        {mission.phase !== "brief" && (
          <div className="fm-objective" aria-live="polite">
            {mission.phase === "restored" ? (
              <>
                <small>
                  <Sparkles size={16} /> Mission complete
                </small>
                <h2>Life returns</h2>
                <p>A look at how the creek could recover over time.</p>
              </>
            ) : mission.phase === "expired" ? (
              <>
                <small>
                  <Clock3 size={16} /> Time's up
                </small>
                <h2>Partial recovery</h2>
                <p>The creek keeps every improvement you made.</p>
              </>
            ) : (
              <>
                <small>
                  {hasClue ? <Sparkles size={16} /> : <Compass size={16} />}{" "}
                  {hasClue
                    ? "New discovery"
                    : `Station ${String((current?.id ?? 0) + 1).padStart(2, "0")} of 12`}
                </small>
                <h2>{current?.name}</h2>
                <p>
                  {hasClue
                    ? discoveryNotice?.discovery
                    : near
                      ? "Inspect the station to find the problem."
                      : "Follow the gold marker to the next station."}
                </p>
                {near && (
                  <button
                    ref={noticeFocus}
                    className="fm-primary fm-action"
                    type="button"
                    onClick={interact}
                    data-testid="forest-interact"
                  >
                    {hasClue ? current?.repair : "Inspect station"} <kbd>E</kbd>
                  </button>
                )}
                {!near && (kayak.near || kayak.boarded) && (
                  <button
                    className="fm-primary fm-action"
                    type="button"
                    onClick={() => scene.current?.kayak.toggle()}
                    data-testid="forest-kayak"
                    disabled={kayak.boarded && !kayak.canBeach}
                  >
                    {kayak.boarded
                      ? kayak.canBeach
                        ? "Beach the kayak"
                        : "Paddle closer to a bank"
                      : "Board the kayak"}{" "}
                    <kbd>E</kbd>
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </section>
      {repairNotice && toast && mission.phase === "active" && (
        <div key={repairNotice.id} role="status" className="fm-toast">
          <Leaf size={18} />
          <span>{repairNotice.result}</span>
          <b>+{mission.notice?.points}</b>
        </div>
      )}
      {(mission.phase === "brief" ||
        mission.phase === "paused" ||
        showSummary) && (
        <div className="fm-overlay">
          <section
            className="fm-dialog"
            aria-label={showSummary ? "Mission results" : "Mission briefing"}
          >
            <p className="fm-crumb">
              <Leaf size={17} /> Abu Dhabi · Field mission
            </p>
            <h2>
              {showSummary
                ? mission.phase === "restored"
                  ? "The forest is thriving"
                  : "Time's up"
                : mission.phase === "paused"
                  ? "Mission paused"
                  : "Restore the Hidden Forest"}
            </h2>
            <p>
              {showSummary
                ? `${mission.found} of 12 discoveries · ${mission.fixed} of 12 fixes · ${health}% forest health · ${mission.score.toLocaleString("en-US")} points.`
                : mission.phase === "brief"
                  ? "You have five minutes. Follow the gold stations, look for evidence, then fix each problem. Quick fixes build a score combo."
                  : "The timer is stopped. Resume when you're ready."}
            </p>
            {showSummary && (
              <p>
                {mission.phase === "restored"
                  ? "The final time-lapse illustrates possible recovery over time, not growth in five minutes."
                  : "Your partial recovery stays visible until you restart or leave."}
              </p>
            )}
            {!showSummary && (
              <div className="fm-settings">
                <Settings2 size={19} />
                <label>
                  Graphics{" "}
                  <select
                    value={quality}
                    onChange={e => setQuality(e.target.value as Quality)}
                  >
                    <option value="auto">Auto</option>
                    <option value="balanced">Balanced</option>
                    <option value="reduced">Reduced</option>
                  </select>
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={reduced}
                    onChange={e => setReduced(e.target.checked)}
                  />{" "}
                  Reduce motion
                </label>
              </div>
            )}
            <div className="fm-actions">
              <button
                ref={focusTarget}
                className="fm-primary"
                type="button"
                onClick={
                  showSummary
                    ? () => {
                        setReview(false);
                        stageFocus.current?.focus();
                      }
                    : toggle
                }
                disabled={!showSummary && !available}
              >
                {showSummary
                  ? "View the creek"
                  : mission.phase === "brief"
                    ? "Start mission"
                    : "Resume mission"}
              </button>
              {(showSummary || mission.phase === "paused") && (
                <button type="button" onClick={restart}>
                  <RotateCcw size={16} /> Restart
                </button>
              )}
              <Link href="/eco-journey?chapter=abu-dhabi">
                <ArrowLeft size={16} /> Back to book
              </Link>
            </div>
            {issue && !available && <p role="alert">{issue}</p>}
          </section>
        </div>
      )}
      {(mission.phase === "expired" || mission.phase === "restored") && (
        <div className="fm-review">
          <button type="button" onClick={() => setReview(true)}>
            Results
          </button>
          <button type="button" onClick={restart}>
            Restart
          </button>
        </div>
      )}
    </main>
  );
}
