import { capacity, forecast, changes, hours } from "./heat.js";

// Keep the test independent of the planning budget. Nothing is committed
// to the three building designs when a student experiments with the grid.
export function summer({ t, format, icon, thumbs, back, finish, win, render }) {
  const $ = id => document.getElementById(id);
  const moves = [false, false, false];
  let hour = 1,
    mode = "plan",
    timer,
    blocked = false,
    key = "",
    data;
  function stop() {
    clearTimeout(timer);
    if (mode === "running") mode = "plan";
  }
  function reset() {
    stop();
    moves.fill(false);
    hour = 1;
    mode = "plan";
    blocked = false;
    key = "";
  }
  function snapshot() {
    return { hour, moves: moves.slice() };
  }
  const time = i => format(String(hours[i]).padStart(2, "0") + ":00");
  function refresh(id) {
    render();
    if (id) $(id)?.focus({ preventScroll: true });
  }
  function toggle(i) {
    if (mode === "running" || mode === "won") return;
    blocked = !moves[i] && data.used === 2;
    if (!blocked) {
      moves[i] = !moves[i];
      mode = "plan";
      hour = i === 2 ? 2 : 1;
    }
    refresh("move" + i);
  }
  function select(i) {
    if (mode === "running") return;
    hour = i;
    refresh("hour" + i);
    if ($("scene").getBoundingClientRect().top < 0) window.scrollTo(0, 0);
  }
  function test() {
    if (mode === "running") {
      complete();
      return;
    }
    if (mode === "won") {
      finish();
      return;
    }
    blocked = false;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      complete();
      return;
    }
    mode = "running";
    hour = 0;
    refresh();
    window.scrollTo(0, 0);
    $("summer").scrollTop = 0;
    function advance() {
      if (++hour > 2) {
        complete();
        return;
      }
      refresh();
      timer = setTimeout(advance, 1550);
    }
    timer = setTimeout(advance, 1450);
  }
  function complete() {
    stop();
    mode = data.success ? "won" : "retry";
    if (data.success) win(data);
    hour = data.success ? 2 : data.worst;
    refresh("runDay");
    if (mode === "won") {
      $("dayTitle").focus({ preventScroll: true });
      window.scrollTo(0, 0);
      $("summer").scrollTop = 0;
    } else $("runDay").scrollIntoView({ block: "nearest" });
  }
  function show(slots, designs) {
    const signature = slots.join() + ":" + designs.join();
    if (key !== signature) {
      reset();
      key = signature;
    }
    data = forecast(slots, designs, moves);
    const { used, peak, worst, before, demand } = data;
    const won = mode === "won",
      running = mode === "running",
      failed = mode === "retry";
    $("town").dataset.outcome = mode;
    $("town").dataset.hour = hour;
    $("chapter").textContent = t("Summer test", "اختبار الصيف");
    $("dayLabel").innerHTML =
      icon("sun") + t("Heatwave  /  44°C", "موجة حرّ  /  ٤٤°م");
    $("dayTitle").textContent = won
      ? t("You kept the lights on!", "أبقيتِ الأنوار مضاءة!")
      : t("Keep the power on", "حافظي على الكهرباء");
    $("dayIntro").textContent = won
      ? moves[2]
        ? t(
            "Charging earlier raised morning demand but eased the evening peak. Tap a time to compare.",
            "زاد الشحن المبكّر الطلب صباحاً وخفّف الضغط مساءً. اختاري وقتاً للمقارنة."
          )
        : t(
            "Less cooling reduced the strain on the grid. Tap a time to compare.",
            "خفّضتِ الحاجة إلى التبريد فخفّ الضغط على الشبكة. اختاري وقتاً للمقارنة."
          )
      : t(
          "AC units need more power in today’s heat. Choose up to two actions to keep all three readings at 60 or less.",
          "يحتاج التبريد إلى كهرباء أكثر اليوم. اختاري إجراءين كحد أقصى لتبقى كل قراءة عند ٦٠ نقطة أو أقل."
        );
    $("clockLabel").textContent = t("Grid demand", "الطلب على الكهرباء");
    $("ceiling").textContent = t("Limit 60", "الحدّ ٦٠");
    $("daySlots").innerHTML = demand
      .map((value, i) => {
        const bad = value > capacity;
        const state = bad
          ? t("Over by ", "تجاوز بمقدار ") + format(value - capacity)
          : t("Within limit", "ضمن الحدّ");
        return (
          '<button type="button" id="hour' +
          i +
          '" data-over="' +
          bad +
          '" aria-pressed="' +
          (hour === i) +
          '" ' +
          (running ? "disabled" : "") +
          '><span dir="ltr">' +
          time(i) +
          '</span><b dir="ltr">' +
          format(value) +
          '</b><span class="track"><i style="width:' +
          (value / 80) * 100 +
          '%"></i></span><small>' +
          state +
          "</small></button>"
        );
      })
      .join("");
    hours.forEach((_, i) => ($("hour" + i).onclick = () => select(i)));
    const cards = [
      [
        t("Lower classroom blinds", "أغلقي ستائر الصفوف"),
        t(
          "Block direct sun so the AC works less.",
          "احجبي الشمس لتخفيف عمل المكيّفات."
        ),
      ],
      [
        t("Close cold-room doors", "أغلقي أبواب غرف التبريد"),
        t(
          "Keep cold air inside the food store.",
          "احتفظي بالهواء البارد داخل المخزن."
        ),
      ],
      [
        t("Charge cars earlier", "قدّمي موعد شحن السيارات"),
        t(
          "Use morning sunshine instead of charging at peak times.",
          "استفيدي من شمس الصباح للشحن بعيداً عن أوقات الذروة."
        ),
      ],
    ];
    $("moveLabel").textContent = won
      ? t("Your response", "إجراءاتكِ")
      : t("Choose actions", "اختاري الإجراءات");
    $("remaining").textContent = format(used) + t(" of 2 selected", " من ٢");
    $("moves").innerHTML = cards
      .map(([name, detail], i) => {
        const delta = changes[i]
          .map((v, j) =>
            v
              ? '<span dir="ltr" class="' +
                (v > 0 ? "added" : "saved") +
                '">' +
                time(j) +
                " " +
                (v > 0 ? "+" : "−") +
                format(Math.abs(v)) +
                "</span>"
              : ""
          )
          .join("");
        return (
          '<button id="move' +
          i +
          '" aria-pressed="' +
          moves[i] +
          '" ' +
          (running || won ? "disabled" : "") +
          '><img src="' +
          thumbs[i] +
          '" alt=""><span class="moveCopy"><strong>' +
          name +
          "</strong><span>" +
          detail +
          '</span><span class="deltas">' +
          delta +
          '</span></span><span class="moveCheck">' +
          icon(moves[i] ? "check" : "plus") +
          "</span></button>"
        );
      })
      .join("");
    moves.forEach((_, i) => ($("move" + i).onclick = () => toggle(i)));
    let message;
    if (blocked)
      message = t(
        "Both actions are in use. Tap a selected action to remove it first.",
        "اخترتِ إجراءين. اضغطي على أحدهما لإلغائه أولاً."
      );
    else if (running)
      message = t("Testing the grid at ", "اختبار الشبكة عند ") + time(hour);
    else if (won)
      message =
        t("Peak demand fell from ", "انخفضت ذروة الطلب من ") +
        format(Math.max(...before)) +
        t(" to ", " إلى ") +
        format(peak) +
        t(" points.", " نقطة.");
    else if (failed)
      message =
        time(worst) +
        t(" is still over by ", " ما زال التجاوز بمقدار ") +
        format(peak - capacity) +
        ". " +
        (worst === 2
          ? t(
              "Try moving charging to the morning.",
              "جرّبي نقل الشحن إلى الصباح."
            )
          : t(
              "Look for a bigger afternoon saving.",
              "ابحثي عن توفير أكبر بعد الظهر."
            ));
    else if (data.success)
      message = t(
        "Forecast within limits. Run the day to check.",
        "التوقعات ضمن الحدّ. اختبري اليوم للتأكّد."
      );
    else
      message =
        t("Cut at least ", "خفّضي القراءة بمقدار ") +
        format(peak - capacity) +
        t(peak - capacity === 1 ? " point at " : " points at ", " عند ") +
        time(worst) +
        (used === 2
          ? t(". Tap an action to undo it.", ". اضغطي على إجراء لإلغائه.")
          : "");
    $("dayAdvice").textContent = message;
    $("dayAdvice").className = blocked || failed ? "warn" : "";
    $("runDay").innerHTML =
      (won
        ? t("See results", "عرض النتائج")
        : running
          ? t("Skip to result", "تخطّي العرض")
          : failed
            ? t("Test again", "أعيدي الاختبار")
            : t("Run the day", "اختبري اليوم")) + icon("arrow");
    $("runDay").onclick = test;
    $("leaveDay").innerHTML = icon("back") + t("City", "المدينة");
    $("leaveDay").onclick = back;
    $("daySky").innerHTML =
      icon(hour === 2 ? "moon" : "sun") +
      '<b dir="ltr">' +
      time(hour) +
      "</b><span>" +
      [
        t("Morning", "الصباح"),
        t("Afternoon", "بعد الظهر"),
        t("Evening", "المساء"),
      ][hour] +
      "</span>";
    $("demandNow").innerHTML =
      icon("power") +
      "<span>" +
      t("Before", "قبل") +
      " <b>" +
      format(before[hour]) +
      "</b></span>" +
      icon("arrow") +
      "<span>" +
      t("Now", "الآن") +
      " <b>" +
      format(demand[hour]) +
      "</b></span>";
    $("demandNow").dataset.over = demand[hour] > capacity;
    document.querySelectorAll(".landmark").forEach(tag => {
      const id = Number(tag.dataset.id);
      tag.dataset.applied = moves[id];
      const delta = moves[id] ? changes[id][hour] : 0;
      if (delta)
        tag.innerHTML +=
          '<b dir="ltr">' +
          (delta > 0 ? "+" : "−") +
          format(Math.abs(delta)) +
          "</b>";
    });
  }
  return { show, stop, reset, snapshot, toggle, summary: () => data };
}
