// Reuse the book's verified model, local inference and scale-independent thresholds.
import {
  HandTrackingRuntime,
  type CameraStatus,
} from "../../client/src/components/book/gestures/HandTrackingRuntime";
import {
  OPTIONS,
  looksLikePointing,
  pinchRatio,
  screenPoint,
  type HandSample,
} from "../../client/src/components/book/gestures/GestureClassifier";

type Point = { x: number; y: number };
type Action =
  | { type: "pair"; points: Point[]; held: boolean }
  | { type: "point"; point: Point; click: boolean }
  | { type: "none"; visible: boolean };

export function recognizer(send: (action: Action) => void) {
  let lastPoint = -Infinity,
    lastClick = -Infinity,
    since = -1,
    down = false;
  let pointer: Point | null = null;
  let pair: Point[] = [];
  const lerp = (a: Point | undefined | null, b: Point) =>
    a ? { x: a.x + 0.4 * (b.x - a.x), y: a.y + 0.4 * (b.y - a.y) } : b;
  return (sample: HandSample, now: number) => {
    const hands = sample.landmarks || [];
    const position = (i: number) =>
      screenPoint(hands[i], innerWidth, innerHeight);
    if (hands.length === 2) {
      pointer = null;
      since = -1;
      down = false;
      pair = [position(0), position(1)]
        .sort((a, b) => a.x - b.x)
        .map((p, i) => lerp(pair[i], p));
      send({
        type: "pair",
        points: pair,
        held: hands.every(hand => pinchRatio(hand) < 0.54),
      });
      return;
    }
    pair = [];
    const hand = hands[0],
      category = sample.gestures?.[0]?.[0];
    const pointing =
      hand &&
      (looksLikePointing(hand) ||
        (category?.categoryName === "Pointing_Up" && category.score >= 0.51));
    const ratio = pinchRatio(hand || null);
    if (ratio >= OPTIONS.pinchReleaseRatio) down = false;
    if (
      hand &&
      pointer &&
      ratio < OPTIONS.pinchCloseRatio &&
      (down || now - lastPoint < OPTIONS.pointerGraceMs)
    ) {
      // Lock the target while the thumb and fingertip meet.
      if (since < 0) since = now;
      const click =
        !down &&
        now - since >= OPTIONS.pinchStableMs &&
        now - lastClick > OPTIONS.clickCooldownMs;
      if (click) {
        down = true;
        lastClick = now;
      }
      send({ type: "point", point: pointer, click });
      return;
    }
    since = -1;
    if (pointing && ratio >= OPTIONS.pinchReleaseRatio) {
      lastPoint = now;
      pointer = lerp(pointer, position(0));
      send({ type: "point", point: pointer, click: false });
      return;
    }
    if (!hand || now - lastPoint > OPTIONS.pointerGraceMs) pointer = null;
    send({ type: "none", visible: Boolean(hand) });
  };
}
export function camera(
  send: (action: Action) => void,
  status: (s: CameraStatus) => void
) {
  return new HandTrackingRuntime(recognizer(send), status);
}
