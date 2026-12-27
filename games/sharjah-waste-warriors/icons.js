const paths = {
  recycle:
    "M9 6l2-3a2 2 0 013 0l3.2 5.5m-5-1 5.5 1.7L19 4M20 12l2 3a2 2 0 01-2 3h-7m3-4-4 4 4 4M8 18H4a2 2 0 01-2-3l4-7m1.5 5.5L6 8l-5 1.5",
  arrow: "M3 12h17m-7-7 7 7-7 7",
  time: "M22 12a10 10 0 11-20 0 10 10 0 0120 0M12 6v6l4 2",
  shield: "M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6",
  check: "M4 12.5 9.5 18 20 6",
  scan: "M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M1 12h22M8 8h8M8 16h8",
  pause: "M7 5h3v14H7zM15 5h3v14h-3z",
  sound: "M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6m3-9q6 6 0 12",
  mute: "M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5",
  fast: "m3 6 6 6-6 6M12 6l6 6-6 6",
  streak: "M14 2 4 14h7l-1 8 10-13h-7z",
  0: "M10 2h4v4l3 4v10q0 2-2 2H9q-2 0-2-2V10l3-4zM9 5h6M7 11h10M7 17h10",
  1: "M5 21V3h10l4 4v14zM14 3v5h5m-10 4h6m-6 4h6",
  2: "M6 4q6-3 12 0v2l-1 1 1 2v8l-1 1 1 2q-6 3-12 0v-2l1-1-1-1V9l1-2-1-1zM6 5q6 2 12 0M7 18q5 2 10 0M10 13l4-3m-4 6 4-3",
  3: "M5 8l2-2V3h10v3l2 2v12q0 2-2 2H7q-2 0-2-2zM7 6h10m-9 4v8",
  4: "M3 21 16 8M6 18C1 6 16 6 21 2c0 8-1 21-15 16Z",
  5: "M10 4a2.3 2.3 0 014 0l8 14a2 2 0 01-2 3H4a2 2 0 01-2-3zM12 9v5m0 3v.2",
};
export const icon = key =>
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
  paths[key] +
  '"/></svg>';
