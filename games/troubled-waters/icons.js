const line = {
  music:
    "M9 17V5l11-2v12M9 5v4l11-2M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M20 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0",
  pause: "M8 5v14M16 5v14",
  up: "M12 21V3m-7 7 7-7 7 7",
  sound: "M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6m3-9q6 6 0 12",
  mute: "M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6",
  nav: "M12 2 3 21l9-5 9 5z",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  back: "M20 12H4m7-7-7 7 7 7",
  book: "M12 6c-3-2-6-2-10-2v15q6-1 10 2 4-3 10-2V4q-6 0-10 2v15M6 8l2 .5m-2 3 2 .5",
  eye: "M1 12Q12-4 23 12 12 28 1 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  camera:
    "M3 7h4l2-3h6l2 3h4q1 0 1 2v10q0 1-1 1H3q-1 0-1-1V8q0-1 1-1M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  cross: "M6 6l12 12M6 18 18 6",
  compare: "M9 7l-5 5 5 5m6 0 5-5-5-5",
  check: "M4 13l5 5L21 6",
  sample: "M8 2h8m-6 0v7L4 20q-1 2 2 2h12q3 0 2-2L14 9V2M8 15q3 1 5 0t4 .5",
  water:
    "M2 8q2.5 2.6 5 0t5 0 5 0 5 0M2 13q2.5 2.6 5 0t5 0 5 0 5 0M2 18q2.5 2.6 5 0t5 0 5 0 5 0",
  download: "M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5",
  seal: "M12 1Q17 4 22 5v6q0 8-10 12Q2 19 2 11V5Q7 4 12 1ZM12 18v-6q0-6 6-6-1 6-6 6-6 0-6-5 5 0 6 5m-6 3q2 2 6 0t6 0M9 18q3-1.4 6 0",
  pin: "M4 10a8 8 0 1 1 16 0q0 5-8 12Q4 15 4 10ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  flag: "M5 22V3q3-2 7 0t8 0v10q-3 2-8 0t-7 0",
};
export function icon(n) {
  return (
    '<svg class="' +
    (["arrow", "back"].includes(n) ? "arrow" : "") +
    '" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' +
    (n === "seal" ? 1.1 : 1.7) +
    '" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    line[n] +
    '"/></svg>'
  );
}
