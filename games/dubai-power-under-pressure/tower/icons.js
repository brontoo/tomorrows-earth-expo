const shapes = {
  bolt: "M14 2 4 14h7l-1 8 10-13h-7Z",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2",
  gauge: "M3 18a10 10 0 1 1 18 0ZM12 14l5-6M5 13h1M8 8l1 1M12 6v1",
  bulb: "M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 4-4 5-4 9ZM10 21h4",
  pause: "M8 5v14M16 5v14",
  sound: "M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q6 7 0 14",
  mute: "M3 9h4l5-4v14l-5-4H3ZM16 9l6 6M22 9l-6 6",
  left: "M20 12H4m7-7-7 7 7 7",
  right: "M4 12h16m-7-7 7 7-7 7",
  up: "M12 20V4m-7 7 7-7 7 7",
  down: "M12 4v16m-7-7 7 7 7-7",
  scan: "M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5m-1-3h20M9 9v6h6V9Z",
  hand: "M7 13V4a1.5 1.5 0 0 1 3 0v7-3a1.5 1.5 0 0 1 3 0v3-2a1.5 1.5 0 0 1 3 0v3-1a1.5 1.5 0 0 1 3 0v5q0 5-5 5h-4q-2 0-4-3l-3-5q0-3 2-2Z",
  chip: "M5 5H19V19H5ZM9 9H15V15H9ZM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
  shield: "M12 2 21 6v5q0 7-9 11-9-4-9-11V6ZM8 12l3 3 5-6",
  help: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9.5 9a2.6 2.6 0 1 1 4 2.3Q12 12 12 14m0 3h.1",
  ac: "M12 2v20M3.5 7l17 10m0-10-17 10M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4M17 19l-1-4 4-1M20 10l-4-1 1-4M7 19l1-4-4-1",
  blinds: "M3 4H21M4 8H20M4 12H20M4 16H16M19 5v14m-1 1h2",
  screens: "M3 4H21V17H3ZM12 17v3m-5 0h10",
  strip: "M6 9h12v3a6 6 0 1 1-12 0ZM9 3v6m6-6v6m-3 9v4",
  sync: "M4 11a8 8 0 0 1 14-4l2 3V4m-6 6h6M20 13a8 8 0 0 1-14 4l-2-3v6m6-6H4",
  lock: "M5 10H19V21H5ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3",
  check: "M4 12l5 5L20 6",
  warning: "M12 4v10m0 5h.1",
};
export const icon = (id, cls = "") =>
  '<svg aria-hidden="true" class="' +
  cls +
  '" viewBox="0 0 24 24"><path d="' +
  shapes[id === "lights" ? "bulb" : id] +
  '"/></svg>';
