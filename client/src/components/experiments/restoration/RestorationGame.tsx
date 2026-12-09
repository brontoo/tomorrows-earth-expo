import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Compass,
  Minus,
  Pause,
  Plus,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  ecology,
  flow,
  future,
  initial,
  mission,
  objective,
  outcomes,
  parts,
  plots,
  range,
  remaining,
  responseDone,
  sites,
  start,
  target,
  tools,
  waste,
  dist,
  type Command,
  type Part,
  type Position,
  type State,
  type Tool,
} from "./mission";
import {
  mountRestoration,
  type Graphics,
  type Quality,
} from "./restorationScene";
import { enableForestAudio } from "../../book/worlds/forestAudio";
import "./restoration.css";

const movement: Record<string, string> = {
  w: "forward",
  a: "left",
  s: "back",
  d: "right",
  ArrowUp: "forward",
  ArrowLeft: "left",
  ArrowDown: "back",
  ArrowRight: "right",
};
const categories = ["plastic", "metal", "glass", "gear"] as const;
const scoreLabels = [
  "Pollution management",
  "Hydrological restoration",
  "Habitat and planting",
  "Wildlife protection",
  "Scientific decisions",
  "Resources and time",
];
const maxScores = [20, 25, 20, 15, 10, 10];
type Panel =
  "sort" | "pipe" | "nursery" | "review" | "plot" | "wildlife" | "log" | "help";
const symbols = ["↑", "→", "↓", "←"];
const inlet = ["↓", "←", "↑", "→"];
const pad = (number: number) => String(number).padStart(2, "0");
function clock(ms: number) {
  const seconds = Math.ceil(ms / 1000);
  return `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`;
}

function Sheet({
  title,
  children,
  close,
}: {
  title: string;
  children: ReactNode;
  close?: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);
  return (
    <dialog
      className="restore-dialog"
      ref={dialog}
      aria-label={title}
      onCancel={event => {
        event.preventDefault();
        close?.();
      }}
    >
      <header>
        <h2>{title}</h2>
        {close && (
          <button type="button" aria-label="Close panel" onClick={close}>
            ×
          </button>
        )}
      </header>
      {children}
    </dialog>
  );
}

function PipePlanner({
  state,
  act,
}: {
  state: State;
  act: (
    verb: string,
    options?: Partial<Extract<Command, { type: "act" }>>
  ) => void;
}) {
  const [part, setPart] = useState<Part>("settle");
  const [turn, setTurn] = useState(0);
  const [selected, setSelected] = useState(1);
  const valid = flow(state.board);
  const stock = (type: Part) =>
    (type === "straight" || type === "elbow" ? 2 : 1) -
    Object.values(state.board).filter(cell => cell?.part === type).length;
  return (
    <div className="restore-pipes">
      <p>
        Direct runoff from the inlet to the coastal outfall. Use sediment
        pretreatment first, then the stormwater media bed. Arrows show the inlet
        and outlet of each component.
      </p>
      <div className="pipe-controls">
        <div className="restore-pipe-select">
          <label htmlFor="restoration-component">Component type</label>
          <select
            id="restoration-component"
            value={part}
            onChange={e => setPart(e.target.value as Part)}
          >
            {Object.entries(parts).map(([id, name]) => (
              <option key={id} value={id}>
                {name} ({stock(id as Part)} free)
              </option>
            ))}
          </select>
        </div>
        <button type="button" onClick={() => setTurn((turn + 1) % 4)}>
          Rotate clockwise
        </button>
        <span aria-label="Selected component orientation">
          In {inlet[turn]} Out{" "}
          {
            symbols[
              ((part === "elbow" ? 2 : part === "elbow-left" ? 0 : 1) + turn) %
                4
            ]
          }
        </span>
      </div>
      <div className="pipe-grid" aria-label="Treatment pad">
        {Array.from({ length: 12 }, (_, i) => {
          const tile = state.board[i];
          const line = tile
            ? `${inlet[tile.turn]} ${symbols[((tile.part === "elbow" ? 2 : tile.part === "elbow-left" ? 0 : 1) + tile.turn) % 4]}`
            : "";
          return (
            <button
              type="button"
              key={i}
              disabled={i === 0 || i === 11}
              aria-pressed={i === selected}
              data-flow={state.tested && valid?.includes(i)}
              aria-label={`Cell ${i + 1}${tile ? ", " + parts[tile.part] : ""}`}
              onClick={() => setSelected(i)}
            >
              <small>
                {i === 0
                  ? "INLET"
                  : i === 11
                    ? "OUTFALL"
                    : tile
                      ? parts[tile.part]
                      : i + 1}
              </small>
              <strong>{i === 0 ? "→" : i === 11 ? "→" : line || "·"}</strong>
            </button>
          );
        })}
      </div>
      <div className="restore-actions">
        <button
          type="button"
          disabled={state.tested}
          onClick={() => act("pipe-place", { cell: selected, part, turn })}
        >
          Place component
        </button>
        <button
          type="button"
          disabled={!state.board[selected] || state.tested}
          onClick={() => act("pipe-remove", { cell: selected })}
        >
          Remove component
        </button>
        <button
          type="button"
          className="restore-primary"
          disabled={state.tested}
          onClick={() => act("pipe-test")}
        >
          {state.tested ? "Treatment running" : "Test flow"}
        </button>
      </div>
    </div>
  );
}

export default function RestorationGame() {
  const canvas = useRef<HTMLDivElement>(null);
  const scene = useRef<ReturnType<typeof mountRestoration> | null>(null);
  const keySet = useRef(new Set<string>());
  const audio = useRef<ReturnType<typeof enableForestAudio> | null>(null);
  const [state, setState] = useState<State>(() => initial());
  const stateRef = useRef(state);
  const [now, setNow] = useState(() => performance.now());
  const [readiness, setReadiness] = useState<number | null>(null);
  const [fatal, setFatal] = useState("");
  const [assetNotice, setAssetNotice] = useState("");
  const [panel, setPanel] = useState<{ type: Panel; id: string } | null>(null);
  const panelRef = useRef(panel);
  const [touch, setTouch] = useState(matchMedia("(pointer: coarse)").matches);
  const [muted, setMuted] = useState(true);
  const [reduce, setReduce] = useState(
    matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [quality, setQuality] = useState<Quality>(
    matchMedia("(pointer: coarse)").matches ? "reduced" : "balanced"
  );
  const renderSettings = useRef({ reduce, quality });
  renderSettings.current = { reduce, quality };
  const [position, setPosition] = useState<Position>(start);
  const [focus, setFocus] = useState<string | null>(null);
  const [graphics, setGraphics] = useState<Graphics | null>(null);
  const [horizon, setHorizon] = useState<6 | 12 | 36>(12);
  const interactRef = useRef<(id?: string) => void>(() => {});
  const [mapOpen, setMapOpen] = useState(true);
  const [waypoint, setWaypoint] = useState("station");
  const elapsed = remaining(state, now);

  function send(command: Command) {
    const current = stateRef.current;
    const next = mission(current, command);
    if (next !== current) {
      stateRef.current = next;
      setState(next);
      if (next.note !== current.note && !muted) {
        audio.current?.setTide(next.opened ? 70 : 26);
        audio.current?.transition();
      }
    }
  }
  const sendRef = useRef(send);
  sendRef.current = send;
  function tick(type: "begin" | "pause" | "resume" | "tick") {
    const current = performance.now();
    setNow(current);
    send({ type, now: current });
  }
  function act(
    id: string,
    verb: string,
    options: Partial<Extract<Command, { type: "act" }>> = {}
  ) {
    const pos = scene.current?.position();
    if (pos)
      send({ ...options, type: "act", id, verb, pos, now: performance.now() });
  }
  function popup(type: Panel, id: string) {
    keySet.current.clear();
    const next = { type, id };
    panelRef.current = next;
    setPanel(next);
  }
  function closePanel() {
    panelRef.current = null;
    setPanel(null);
    keySet.current.clear();
  }
  function interact(id?: string) {
    if (stateRef.current.phase !== "active" || panelRef.current) return;
    const object = target(id ?? scene.current?.target() ?? "");
    const p = scene.current?.position();
    if (!object || !p || dist(p, object) > range) return;
    const type: Partial<Record<typeof object.kind, Panel>> = {
      sorting: "sort",
      pipe: "pipe",
      nursery: "nursery",
      review: "review",
      plot: "plot",
      wildlife: "wildlife",
    };
    const sheet = type[object.kind];
    if (sheet) popup(sheet, object.id);
    else act(object.id, "interact");
  }
  interactRef.current = interact;

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    try {
      scene.current = mountRestoration(element, {
        state: () => stateRef.current,
        inputs: keySet.current,
        frozen: () =>
          Boolean(panelRef.current) || stateRef.current.phase !== "active",
        interact: id => interactRef.current(id),
        tracking: (pos, id) => {
          setPosition(pos);
          setFocus(id);
        },
        ready: setReadiness,
        graphics: setGraphics,
        issue: message => {
          if (message.startsWith("Graphics")) {
            sendRef.current({ type: "pause", now: performance.now() });
            setFatal(message);
          } else setAssetNotice(message);
        },
        quality: () => renderSettings.current.quality,
        reduced: () => renderSettings.current.reduce,
      });
    } catch {
      setFatal("A WebGL 2 context is required to start the mission.");
    }
    return () => {
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const time = performance.now();
      setNow(time);
      sendRef.current({ type: "tick", now: time });
    }, 200);
    function keyboard(event: KeyboardEvent) {
      const code = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      const elem = event.target;
      if (
        elem instanceof HTMLInputElement ||
        elem instanceof HTMLSelectElement ||
        elem instanceof HTMLTextAreaElement
      )
        return;
      const action = movement[code];
      if (event.type === "keyup") {
        if (action) keySet.current.delete(action);
        return;
      }
      if (panelRef.current || stateRef.current.phase !== "active") return;
      if (action) {
        event.preventDefault();
        keySet.current.add(action);
      } else if (!event.repeat && code === "e") {
        event.preventDefault();
        interactRef.current();
      } else if (!event.repeat && code === "Escape") {
        keySet.current.clear();
        sendRef.current({ type: "pause", now: performance.now() });
      }
    }
    const release = () => keySet.current.clear();
    document.addEventListener("keydown", keyboard);
    document.addEventListener("keyup", keyboard);
    window.addEventListener("blur", release);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("keydown", keyboard);
      document.removeEventListener("keyup", keyboard);
      window.removeEventListener("blur", release);
    };
  }, []);
  useEffect(
    () => () => {
      void audio.current?.close();
    },
    []
  );

  function restart() {
    const next = initial(state.duration);
    stateRef.current = next;
    setState(next);
    closePanel();
    setWaypoint("station");
    scene.current?.reset();
  }
  function sound() {
    if (audio.current) {
      audio.current.close();
      audio.current = null;
      setMuted(true);
      return;
    }
    try {
      const band = enableForestAudio();
      audio.current = band;
      band.setAmbience(30);
      band.setCues(45);
      setMuted(false);
      void band.wake.catch(() => {
        if (audio.current === band) {
          band.close();
          audio.current = null;
          setMuted(true);
        }
      });
    } catch {
      setMuted(true);
    }
  }

  const stats = ecology(state, now);
  const progress = outcomes(state, now);
  const trend = future(state, now, horizon);
  const active = state.phase === "active";
  const closeSite = target(focus ?? "");
  const plot = panel?.type === "plot" ? target(panel.id) : null;
  const plotStatus = plot ? state.plots[plot.id] : null;
  const landmark = target(waypoint);
  const complete = progress.complete;
  const indicators = [
    ["Waste remaining", `${stats.litter}/${waste.length}`],
    ["Tidal exchange", stats.tidal],
    ["Water condition", stats.water],
    ["Habitat", stats.habitat],
    ["Wildlife safety", stats.safety],
  ];

  return (
    <main className="restore">
      <div
        ref={canvas}
        className="restore-canvas"
        aria-label="Playable mangrove restoration area"
      />
      <header className="restore-hud">
        <div>
          <p>SEVEN EMIRATES / ABU DHABI</p>
          <h1>
            Mangrove Rescue <small>Operation Restore</small>
          </h1>
        </div>
        <div className="restore-clock" data-testid="timer">
          <span>MISSION TIME</span>
          <b>{clock(elapsed)}</b>
        </div>
        <button
          type="button"
          aria-label={muted ? "Enable sound" : "Mute sound"}
          onClick={sound}
        >
          {muted ? <VolumeX /> : <Volume2 />}
        </button>
        <button
          type="button"
          onClick={() => {
            keySet.current.clear();
            tick("pause");
          }}
          disabled={!active}
        >
          <Pause size={18} /> Pause
        </button>
      </header>
      {fatal && (
        <p className="restore-fatal" role="alert">
          {fatal}
        </p>
      )}
      {active && (
        <>
          <section className="restore-objective" aria-label="Mission objective">
            <small>FIELD PRIORITY</small>
            <h2>{objective(state, now)}</h2>
            <p>{state.note}</p>
            {assetNotice && <p>{assetNotice}</p>}
          </section>
          <section
            className="restore-nav"
            aria-label="Navigation and conditions"
          >
            <button
              type="button"
              aria-expanded={mapOpen}
              onClick={() => setMapOpen(!mapOpen)}
            >
              <Compass size={16} /> Site map
            </button>
            {mapOpen && (
              <div className="restore-map" aria-label="Site landmarks">
                <span className="restore-north">N</span>
                {sites
                  .filter(s => s.kind !== "waste")
                  .map(site => (
                    <button
                      type="button"
                      key={site.id}
                      aria-label={`Mark ${site.label}`}
                      title={site.label}
                      data-marked={waypoint === site.id}
                      style={{
                        left: `${((site.x + 13) / 26) * 100}%`,
                        top: `${((site.z + 23) / 36) * 100}%`,
                      }}
                      onClick={() => setWaypoint(site.id)}
                    />
                  ))}
                <span
                  className="restore-player-dot"
                  style={{
                    left: `${((position.x + 13) / 26) * 100}%`,
                    top: `${((position.z + 23) / 36) * 100}%`,
                  }}
                />
              </div>
            )}
            <label>
              Waypoint
              <select
                value={waypoint}
                onChange={e => setWaypoint(e.target.value)}
              >
                {sites
                  .filter(s => s.kind !== "waste")
                  .map(site => (
                    <option value={site.id} key={site.id}>
                      {site.label}
                    </option>
                  ))}
              </select>
            </label>
            {landmark && (
              <small>
                {Math.round(dist(position, landmark))} m to waypoint
              </small>
            )}
            <dl>
              {indicators.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <div className="restore-interaction">
            <button
              type="button"
              className="restore-primary"
              disabled={!closeSite}
              onClick={() => interact()}
            >
              <kbd>E</kbd> {closeSite?.label ?? "Approach an object"}
            </button>
            <p role="status">
              {closeSite
                ? state.boat
                  ? "Kayak deployed"
                  : "Within reach"
                : ""}
            </p>
          </div>
          <footer className="restore-equipment">
            <label>
              Selected tool
              <select
                value={state.tool ?? ""}
                onChange={e =>
                  send({
                    type: "choose",
                    tool: e.target.value as Tool,
                    now: performance.now(),
                  })
                }
                disabled={!state.stocked}
              >
                <option value="" disabled>
                  Field kit required
                </option>
                {Object.entries(tools).map(([key, name]) => (
                  <option key={key} value={key}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <span>
              Waste {state.bag.length}/3 · Seedlings {state.seedlings}/2
            </span>
            <button type="button" onClick={() => popup("log", "")}>
              Field log
            </button>
            <button type="button" onClick={() => setTouch(!touch)}>
              {touch ? "Hide" : "Show"} touch controls
            </button>
          </footer>
          {touch && (
            <div className="restore-touch" aria-label="Touch controls">
              {(
                [
                  ["left", "Move left", ArrowLeft],
                  ["forward", "Move forward", ArrowUp],
                  ["back", "Move backward", ArrowDown],
                  ["right", "Move right", ArrowRight],
                ] as const
              ).map(([key, label, Icon]) => (
                <button
                  type="button"
                  key={key}
                  aria-label={label}
                  onPointerDown={event => {
                    event.currentTarget.setPointerCapture(event.pointerId);
                    keySet.current.add(key);
                  }}
                  onPointerUp={() => keySet.current.delete(key)}
                  onPointerCancel={() => keySet.current.delete(key)}
                  onLostPointerCapture={() => keySet.current.delete(key)}
                >
                  <Icon />
                </button>
              ))}
              <button
                type="button"
                aria-label="Turn left"
                onClick={() => scene.current?.turn(-0.28)}
              >
                <RotateCcw />
              </button>
              <button
                type="button"
                aria-label="Turn right"
                onClick={() => scene.current?.turn(0.28)}
              >
                <RotateCw />
              </button>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => scene.current?.zoom(-1)}
              >
                <Plus />
              </button>
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => scene.current?.zoom(1)}
              >
                <Minus />
              </button>
            </div>
          )}
        </>
      )}
      {(state.phase === "brief" || state.phase === "paused") && (
        <Sheet
          title={
            state.phase === "brief" ? "Operation Restore" : "Mission paused"
          }
          close={
            state.phase === "paused" && !fatal
              ? () => {
                  tick("resume");
                }
              : undefined
          }
        >
          {state.phase === "brief" ? (
            <p>
              As the restoration officer, follow the evidence from runoff to
              recovery. Collect a field kit, then use the map to reach the
              damaged sites.
            </p>
          ) : (
            <p>
              The mission clock is stopped. Resume to return to the same
              position.
            </p>
          )}
          <div className="restore-settings">
            {state.phase === "brief" && (
              <label>
                Mission duration
                <select
                  value={state.duration}
                  onChange={e => {
                    const next = initial(Number(e.target.value));
                    stateRef.current = next;
                    setState(next);
                  }}
                >
                  <option value={20}>20 minutes</option>
                  <option value={30}>30 minutes</option>
                  <option value={45}>45 minutes</option>
                </select>
              </label>
            )}
            <label>
              Graphics quality
              <select
                value={quality}
                onChange={e => setQuality(e.target.value as Quality)}
              >
                <option value="balanced">Balanced</option>
                <option value="reduced">Reduced</option>
              </select>
            </label>
            <label>
              <input
                type="checkbox"
                checked={reduce}
                onChange={e => setReduce(e.target.checked)}
              />{" "}
              Reduce motion
            </label>
          </div>
          <p>
            WASD or arrows to move. Drag to turn, scroll to zoom, and press E
            near an object. Touch controls provide the same actions.
          </p>
          {fatal && <p role="alert">{fatal}</p>}
          <div className="restore-actions">
            <button
              type="button"
              className="restore-primary"
              disabled={readiness === null || Boolean(fatal)}
              onClick={() => {
                tick(state.phase === "brief" ? "begin" : "resume");
              }}
            >
              {state.phase === "brief" ? "Start mission" : "Resume"}
            </button>
            {state.phase === "paused" && (
              <button type="button" onClick={restart}>
                Restart mission
              </button>
            )}
            <a href="/experiments/abu-dhabi-mangrove">
              Scientific inspection lab ↗
            </a>
          </div>
        </Sheet>
      )}
      {active && panel && (
        <Sheet
          title={target(panel.id)?.label ?? "Field log"}
          close={closePanel}
        >
          {panel.type === "sort" && (
            <div className="restore-sort">
              <p>
                Deposit each item in the matching container. The collection
                service takes only sorted waste.
              </p>
              {state.bag.length === 0 && <p>Your carrier is empty.</p>}
              {state.bag.map(id => (
                <section key={id}>
                  <b>{target(id)?.label}</b>
                  <div className="restore-actions">
                    {categories.map(kind => (
                      <button
                        type="button"
                        key={kind}
                        onClick={() => act("sort", kind, { value: id })}
                      >
                        {kind}
                      </button>
                    ))}
                  </div>
                </section>
              ))}
              <button
                type="button"
                className="restore-primary"
                disabled={!state.packed.length}
                onClick={() => act("sort", "haul")}
              >
                Dispatch cart ({state.packed.length})
              </button>
            </div>
          )}
          {panel.type === "pipe" && (
            <PipePlanner
              state={state}
              act={(verb, options) => act("pipe", verb, options)}
            />
          )}
          {panel.type === "nursery" && (
            <>
              <p>
                The tray holds grey mangrove seedlings (<i>Avicennia marina</i>
                ). Survey a site and restore tidal exchange before planting. The
                carrier holds two seedlings.
              </p>
              <p>
                Tray stock {state.supply} · Carried {state.seedlings}/2
              </p>
              <div className="restore-actions">
                <button type="button" onClick={() => act("nursery", "load")}>
                  Load one native seedling
                </button>
                <button
                  type="button"
                  onClick={() => act("nursery", "replenish")}
                >
                  Request replacement stock
                </button>
              </div>
            </>
          )}
          {plot && (
            <>
              <p>
                Use the sampling kit to assess tidal elevation and sediment.
                Plant only at an eligible former mangrove site.
              </p>
              <p>Field stage: {plotStatus ?? "unassessed"}</p>
              <div className="restore-actions">
                {(
                  [
                    ["survey", "Survey elevation and sediment"],
                    ["exclude", "Leave unplanted"],
                    ["prepare", "Prepare with spade"],
                    ["plant", "Plant seedling"],
                    ["protect", "Mark protection buffer"],
                    ["monitor", "Monitor seedling"],
                    ["nutrient", "Assess nutrients"],
                  ] as const
                ).map(([verb, label]) => (
                  <button
                    type="button"
                    key={verb}
                    onClick={() => act(plot.id, verb)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {state.nutrientSurveyed && !state.nutrient && (
                <div className="restore-actions">
                  <button
                    type="button"
                    onClick={() =>
                      act(plot.id, "nutrient-decision", { value: "withhold" })
                    }
                  >
                    Withhold fertilizer
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      act(plot.id, "nutrient-decision", { value: "recommend" })
                    }
                  >
                    Recommend fertilizer
                  </button>
                </div>
              )}
            </>
          )}
          {panel.type === "wildlife" && (
            <>
              <p>
                The bird is entangled in fishing material. Keep back and report
                its position to trained responders.
              </p>
              <div className="restore-actions">
                <button type="button" onClick={() => act("wildlife", "buffer")}>
                  Set an exclusion buffer
                </button>
                <button type="button" onClick={() => act("wildlife", "report")}>
                  Report by radio
                </button>
                <button type="button" onClick={() => act("wildlife", "handle")}>
                  Attempt to approach
                </button>
              </div>
              <p>
                {responseDone(state, now)
                  ? "Trained response completed. The bird was removed for professional assessment."
                  : state.reportedAt !== null
                    ? "Response team notified. Continue field work while responders travel."
                    : "Awaiting a report."}
              </p>
            </>
          )}
          {panel.type === "review" && (
            <>
              <button type="button" onClick={() => act("review", "resupply")}>
                Restock buffer markers ({state.stakes} remaining)
              </button>
              <p>
                Baseline sample{" "}
                {state.baselineWater !== null
                  ? state.baselineWater + "/100"
                  : "missing"}{" "}
                · Follow-up sample{" "}
                {state.followupWater !== null
                  ? state.followupWater + "/100"
                  : "missing"}
              </p>
              <p>Which interpretation fits your observations?</p>
              <div className="restore-actions">
                <button
                  type="button"
                  onClick={() => act("review", "evidence", { value: "litter" })}
                >
                  Litter collection removed dissolved runoff
                </button>
                <button
                  type="button"
                  onClick={() => act("review", "evidence", { value: "both" })}
                >
                  Collection and treatment addressed distinct pressures
                </button>
              </div>
              <p>
                {complete
                  ? "Required activities recorded. Submit to assess the result."
                  : "You can submit a partial report or return to the field."}
              </p>
              <button
                type="button"
                className="restore-primary"
                onClick={() => act("review", "submit")}
              >
                Submit restoration report
              </button>
            </>
          )}
          {panel.type === "log" && (
            <>
              <p>
                Mission indicators are illustrative scores. Sampling and field
                observations are logged below.
              </p>
              <ul>
                {state.log.length ? (
                  state.log.map((line, i) => <li key={i}>{line}</li>)
                ) : (
                  <li>No observations yet.</li>
                )}
              </ul>
            </>
          )}
          <p className="restore-notice" role="status">
            {state.note}
          </p>
        </Sheet>
      )}
      {state.phase === "ended" && (
        <Sheet
          title={
            state.ended === "time"
              ? "Time expired — restoration report"
              : "Restoration report"
          }
        >
          <div className="restore-report">
            <strong>
              {progress.score}
              <small>/100</small>
            </strong>
            <div>
              <h3>
                {complete ? "Restoration objectives met" : "Partial recovery"}
              </h3>
              <p>Indicators summarize your recorded field decisions.</p>
            </div>
          </div>
          <dl>
            {scoreLabels.map((label, i) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {progress.scores[i]} / {maxScores[i]}
                </dd>
              </div>
            ))}
          </dl>
          <ul>
            <li>
              Waste dispatched {state.disposed.length}/{waste.length}. Tidal
              inlet {state.opened ? "clear" : "blocked"} and runoff system{" "}
              {state.tested ? "tested" : "unverified"}.
            </li>
            <li>
              Protected plantings {stats.secured}. Root or habitat disturbances{" "}
              {state.disturbed}.
            </li>
            <li>
              {responseDone(state, now)
                ? "The bird was referred to trained responders."
                : "A completed professional response was not recorded."}
            </li>
          </ul>
          <h3>Field achievements</h3>
          <ul>
            {[
              [state.opened, "Reconnected the natural tidal inlet"],
              [
                plots
                  .filter(p => p.zone !== "damaged")
                  .every(p => state.plots[p.id] === "excluded"),
                "Protected the open mudflat and regenerating stand",
              ],
              [
                responseDone(state, now) && state.contained,
                "Coordinated professional wildlife response",
              ],
              [
                state.disturbed === 0 && state.disposed.length > 0,
                "Worked without recorded habitat disturbance",
              ],
              [
                complete && progress.scores[5] >= 8,
                "Completed the mission efficiently",
              ],
            ]
              .filter(([earned]) => earned)
              .map(([, label]) => (
                <li key={String(label)}>{label}</li>
              ))}
            {progress.score === 0 && <li>No achievements recorded.</li>}
          </ul>
          <h3>Accelerated future scenarios</h3>
          <div className="restore-actions">
            {([6, 12, 36] as const).map(months => (
              <button
                key={months}
                type="button"
                aria-pressed={horizon === months}
                onClick={() => setHorizon(months)}
              >
                {months === 6
                  ? "6 months"
                  : months === 12
                    ? "1 year"
                    : "3 years"}
              </button>
            ))}
          </div>
          <meter
            min={0}
            max={100}
            value={trend.habitat}
            aria-label="Illustrative future habitat index"
          />
          <p>
            Illustrative habitat index {trend.habitat}/100. {trend.label} This
            scenario is uncertain and independent of the mission clock.
          </p>
          <button type="button" className="restore-primary" onClick={restart}>
            Restart mission
          </button>
        </Sheet>
      )}
      <details
        className="restore-performance"
        aria-label="Rendering performance"
      >
        <summary>Rendering</summary>
        <p data-testid="restore-graphics">
          {graphics
            ? `${graphics.fps.toFixed(1)} FPS · ${graphics.p95.toFixed(0)} ms p95 · ${graphics.triangles.toLocaleString()} triangles · ${graphics.calls} draw calls · ${graphics.geometries}/${graphics.textures} geometries/textures · JS heap ${graphics.heap?.toFixed(1) ?? "—"} MiB`
            : "Waiting for frames…"}
        </p>
        <p>
          First scene submission {readiness?.toFixed(0) ?? "—"} ms. Frame rate
          is measured on this browser.
        </p>
      </details>
    </main>
  );
}
