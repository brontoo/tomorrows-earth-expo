import { acTarget, clamp, projectedSaving, power } from "./shift.js";

// The dial uses a 260° sweep. The gap below the two stops is intentional.
function point(value, radius = 88) {
  const angle = ((value - 23) * 26 * Math.PI) / 180;
  return [110 + Math.sin(angle) * radius, 103 - Math.cos(angle) * radius];
}
function arc(a, b) {
  return (
    "M" +
    point(a) +
    " A88 88 0 " +
    (b - a > 180 / 26 ? 1 : 0) +
    " 1 " +
    point(b)
  );
}
export function setupThermostat($, L, act, state) {
  const dial = $("dial");
  $("dialRail").setAttribute("d", arc(18, 28));
  $("comfortArc").setAttribute("d", arc(23, 25));
  for (let i = 0; i <= 50; i++) {
    const v = 18 + i / 5,
      tick = document.createElementNS("http://www.w3.org/2000/svg", "path");
    tick.setAttribute(
      "d",
      "M" + point(v, 97) + " L" + point(v, i % 5 ? 100 : 103)
    );
    tick.setAttribute("stroke", v >= 23 && v <= 25 ? "#abefcd" : "#b5c8cc");
    tick.setAttribute("stroke-width", i % 5 ? "1" : "2");
    $("dialTicks").append(tick);
  }
  const value = () => state().choice.temperature;
  function adjust(t) {
    act("dial", t);
    update();
  }
  function turn(e) {
    const rect = dial.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width * 0.5,
      y = e.clientY - rect.top - (rect.height * 103) / 190;
    if (Math.hypot(x, y) < rect.width * 0.11) return;
    const angle = (Math.atan2(x, -y) * 180) / Math.PI;
    if (Math.abs(angle) > 142) return;
    adjust(23 + angle / 26);
  }
  dial.onpointerdown = e => {
    if (e.button !== 0 || !e.isPrimary) return;
    dial.focus({ preventScroll: true });
    dial.setPointerCapture(e.pointerId);
    turn(e);
  };
  dial.onpointermove = e => {
    if (dial.hasPointerCapture(e.pointerId)) turn(e);
  };
  dial.onkeydown = e => {
    const next = {
      ArrowUp: value() + 1,
      ArrowRight: value() + 1,
      ArrowDown: value() - 1,
      ArrowLeft: value() - 1,
      Home: 18,
      End: 28,
    }[e.key];
    if (next !== undefined) {
      e.preventDefault();
      adjust(next);
    }
    if (e.key === "Enter" && !e.repeat) {
      e.preventDefault();
      act("setAC");
    }
  };
  $("colder").onclick = () => adjust(value() - 1);
  $("warmer").onclick = () => adjust(value() + 1);
  $("setAC").onclick = () => act("setAC");
  function update() {
    const s = state(),
      t = value(),
      saved = projectedSaving(t),
      watts = power(s) - saved;
    const cold = t < 23,
      hot = t > 25;
    const feedback = cold
      ? L("Too cold", "بارد جداً")
      : hot
        ? L("Too warm", "حار جداً")
        : L("Comfortable", "مريح");
    dial.dataset.range = cold ? "cool" : hot ? "warm" : "ok";
    dial.setAttribute("aria-label", L("AC temperature", "درجة ضبط المكيّف"));
    dial.setAttribute("aria-valuenow", t);
    dial.setAttribute("aria-valuetext", t + "°C · " + feedback);
    const [x, y] = point(t);
    $("dialTip").setAttribute("cx", x);
    $("dialTip").setAttribute("cy", y);
    $("dialFill").setAttribute("d", arc(18, t));
    $("degrees").textContent = t + "°C";
    $("comfort").textContent = feedback;
    $("warmer").disabled = t === 28;
    $("colder").disabled = t === 18;
    $("warmer").setAttribute(
      "aria-label",
      L("Raise temperature", "رفع درجة الحرارة")
    );
    $("colder").setAttribute(
      "aria-label",
      L("Lower temperature", "خفض درجة الحرارة")
    );
    $("setAC").textContent = L(
      "Select " + t + "°C",
      "اختاري " + t.toLocaleString("ar-EG") + "°م"
    );
    $("forecastLabel").textContent = L(
      "Projected building demand",
      "الطلب المتوقع للمبنى"
    );
    $("predicted").textContent = (watts / 1000).toFixed(2) + " kW";
    $("forecastBar").style.width = clamp(watts / power(s)) * 100 + "%";
    $("savingLabel").textContent = L("Potential reduction", "الانخفاض المحتمل");
    $("savedWatts").textContent = saved + " W";
    $("reason").hidden = s.choice.wrong === null;
    $("reason").textContent = cold
      ? L(
          "Still too cold. Raise the setting to reduce cooling.",
          "لا يزال الجو بارداً. ارفعي درجة الضبط لتقليل التبريد."
        )
      : hot
        ? L(
            "Too warm for the team. Stay inside the comfort band.",
            "الجو حار للفريق. ابقي ضمن نطاق الراحة."
          )
        : L(
            "Comfortable. Move one degree " +
              (t < acTarget ? "higher" : "lower") +
              " to reach the midpoint.",
            t < acTarget
              ? "ارفعي درجة واحدة للوصول إلى المنتصف."
              : "اخفضي درجة واحدة للوصول إلى المنتصف."
          );
  }
  return update;
}
