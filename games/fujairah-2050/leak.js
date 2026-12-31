import { incident, trace, twist, ports } from "./pipes.js";
import { limits } from "./resources.js";

const $ = id => document.getElementById(id);
// Segments start at the centre of the square. A corner has a rounded bend.
// All pieces rotate clockwise in physical space in both languages.
function fitting(mask) {
  const dirs = [1, 2, 4, 8],
    ends = ["40 0", "80 40", "40 80", "0 40"];
  const [a, b] = dirs
    .filter(bit => mask & bit)
    .map(bit => ends[dirs.indexOf(bit)]);
  const path = "M" + a + " Q40 40 " + b;
  const collars = dirs
    .map((bit, i) =>
      mask & bit
        ? '<g transform="rotate(' +
          i * 90 +
          ' 40 40)"><rect x="24" y="1" width="32" height="9" rx="2" fill="#0b222e"/><rect x="25" y="2" width="30" height="6" rx="2" fill="#ad7d46"/><path d="M27 3h26" stroke="#ffdc96" stroke-width="2"/></g>'
        : ""
    )
    .join("");
  return (
    '<svg viewBox="0 0 80 80" aria-hidden="true"><g fill="none" stroke-linecap="butt">' +
    [
      ["#031722", 27],
      ["#577284", 23],
      ["#adc4c5", 20],
      ["#607f8a", 15],
      ["#203f51", 11],
    ]
      .map(
        ([c, w]) =>
          '<path d="' + path + '" stroke="' + c + '" stroke-width="' + w + '"/>'
      )
      .join("") +
    "</g>" +
    collars +
    '<path class="currentPipe" d="' +
    path +
    '" stroke-width="8" fill="none"/></svg>'
  );
}

export function leakGame({
  t,
  format,
  icon,
  thumbs,
  render,
  leave,
  celebrate,
  restart,
}) {
  let game,
    phase = "scan",
    selected = -1,
    help = -1,
    failed = false,
    timer,
    previous = -1,
    names,
    slots;
  function clear() {
    clearTimeout(timer);
    if (phase === "testing") phase = "repair";
  }
  function reset() {
    clear();
    game = null;
    phase = "scan";
    selected = help = -1;
    failed = false;
  }
  function begin(plan, designs) {
    if (!game) {
      slots = plan.slice();
      game = incident(plan, designs, previous);

      previous = game.branch;
    }
  }
  function state() {
    return {
      slot: slots[selected],
      closed: phase === "repair",
      fixed: phase === "done",
    };
  }
  function refresh(id) {
    render();
    if (id) $(id)?.focus({ preventScroll: true });
  }
  function change(next) {
    phase = next;
    help = -1;
    failed = false;
    refresh("leakTitle");
    $("leakLab").scrollTop = 0;
    if (next === "repair" || next === "testing")
      $("leakLab").scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
  }
  function choose(i) {
    if (phase !== "scan") return;
    selected = i;
    refresh("meter" + i);
  }
  function turn(i) {
    if (phase !== "repair") return;
    game.tiles[i] = twist(game.tiles[i]);
    failed = false;
    help = -1;
    drawPipes();
    $("pipeHint").disabled = trace(game).complete;
    advice();
    const b = $("pipe" + i);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      b.firstChild.animate(
        [{ transform: "rotate(-90deg)" }, { transform: "rotate(0)" }],
        { duration: 180, easing: "ease-out" }
      );
  }
  function next() {
    if (phase === "scan" && selected === game.branch) {
      change("repair");
      return;
    }
    if (phase === "repair") {
      if (!trace(game).complete) {
        failed = true;
        help = -1;
        drawPipes();
        advice();
        return;
      }
      change("testing");
      const finish = () => {
        change("done");
        celebrate();
      };
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) finish();
      else timer = setTimeout(finish, 1800);
    } else if (phase === "done") leave();
  }
  function drawPipes() {
    const { fed } = trace(game);
    const dirs = [
      t("up", "أعلى"),
      t("right", "يمين"),
      t("down", "أسفل"),
      t("left", "يسار"),
    ];
    for (let i = 0; i < 9; i++) {
      const tile = $("pipe" + i);
      tile.dataset.index = format(i + 1);
      tile.style.setProperty("--step", fed.indexOf(i));
      tile.innerHTML = fitting(game.tiles[i]);
      tile.disabled = phase !== "repair";
      tile.classList.toggle("reached", fed.includes(i));
      tile.classList.toggle("hintPipe", help === i);
      tile.setAttribute(
        "aria-label",
        t("Pipe ", "أنبوب ") +
          format(i + 1) +
          " · " +
          ports
            .filter(p => game.tiles[i] & p)
            .map(p => dirs[ports.indexOf(p)])
            .join(" · ") +
          (fed.includes(i) ? t(", connected to inlet", "، متصل بالمدخل") : "")
      );
    }
    $("inlet").style.top = ((Math.floor(game.start / 3) + 0.5) / 3) * 100 + "%";
    $("outlet").style.top = ((Math.floor(game.end / 3) + 0.5) / 3) * 100 + "%";
    $("inlet").textContent = t("IN", "دخول");
    $("outlet").textContent = t("OUT", "خروج");
  }
  function advice() {
    let text = "",
      warning = false;
    if (phase === "scan") {
      if (selected < 0)
        text = t(
          "Select a building to check its meter.",
          "اختاري مبنى لفحص عدّاده."
        );
      else if (selected === game.branch)
        text = t(
          "You found the leak! Close the valve to stop the water before you repair the pipe.",
          "وجدتِ التسرّب! أغلقي الصمّام لإيقاف تدفّق المياه قبل إصلاح الأنبوب."
        );
      else {
        warning = true;
        text = t(
          "This reading matches the plan. Look for a rise in the same row.",
          "هذه القراءة مطابقة للخطة. ابحثي عن زيادة في الصف نفسه."
        );
      }
    } else if (phase === "repair") {
      const { fed, complete } = trace(game);
      warning = failed;
      if (complete)
        text = t(
          "All nine pipes connect. Run the test to restore service.",
          "اتصلت الأنابيب التسعة. اختبري الشبكة لإعادة المياه."
        );
      else if (fed.length === 9)
        text = t(
          "Turn the last pipe toward OUT.",
          "وجّهي آخر أنبوب نحو المخرج."
        );
      else if (help >= 0)
        text =
          t("Turn pipe ", "دوّري الأنبوب ") +
          format(help + 1) +
          t(
            " until it connects to the next section.",
            " حتى يتصل بالجزء التالي."
          );
      else
        text =
          (failed ? t("Gap detected. ", "هناك فجوة. ") : "") +
          format(fed.length) +
          t(
            " of 9 connected. Follow the blue line from IN.",
            " من ٩ متصلة. اتبعي الخط الأزرق من المدخل."
          );
    } else if (phase === "testing")
      text = t(
        "Valve reopening. Checking all three meters…",
        "يُفتح الصمّام الآن ويجري فحص العدّادات…"
      );
    else
      text =
        names[game.branch] +
        t(
          " · Supply restored. All three readings match the plan.",
          " · عادت المياه. القراءات الثلاث تطابق الخطة."
        );
    $("leakStatus").textContent = text;
    $("leakStatus").classList.toggle("warn", warning);
  }
  function show(labels) {
    names = labels;
    const scan = phase === "scan",
      done = phase === "done",
      testing = phase === "testing";
    const { branch, total, loss, normal, live } = game;
    $("town").dataset.hour = done ? 0 : 2;
    $("town").dataset.outcome = phase;
    $("chapter").textContent = t("Bonus mission", "مهمة إضافية");
    $("labTag").innerHTML =
      icon(done ? "sun" : "moon") +
      t(
        done ? "06:00 / Morning report" : "00:00 / The Midnight Leak",
        done ? "٠٦:٠٠ / تقرير الصباح" : "٠٠:٠٠ / تسرّب منتصف الليل"
      );
    $("leakTitle").textContent = scan
      ? t("Where’s the leak?", "أين التسرّب؟")
      : done
        ? t("Water restored", "عادت المياه")
        : testing
          ? t("Testing the line", "اختبار الأنابيب")
          : t("Reconnect the pipe", "أعيدي توصيل الأنبوب");
    $("labIntro").textContent = scan
      ? t(
          "Compare today’s water use with the plan. Tap the building that used more water than expected.",
          "قارني استهلاك المياه اليوم بالخطة. اختاري المبنى الذي استهلك مياهًا أكثر من المتوقّع."
        )
      : done
        ? t("You saved ", "وفّرتِ ") +
          format(loss) +
          t(
            " water points. An unexpected rise in water use can reveal a leak.",
            " من نقاط المياه. قد يكشف تغيّر الاستهلاك عن تسرّب."
          )
        : testing
          ? t(
              "Watch the water reach the outlet.",
              "راقبي وصول المياه إلى المخرج."
            )
          : t(
              "The valve is closed. Tap pipes to rotate them. Connect IN to OUT through all nine pieces.",
              "الصمّام مغلق. اضغطي لتدوير الأنابيب. اربطي المدخل بالمخرج عبر القطع التسع."
            );
    $("labBack").innerHTML = icon("back") + t("Report", "التقرير");
    $("leakTotals").innerHTML =
      icon("water") +
      "<span>" +
      t("City water", "مياه المدينة") +
      '</span><b dir="ltr">' +
      (done ? format(total + loss) + " → " : "") +
      format(done ? total : total + loss) +
      " <small>/ " +
      format(limits[2]) +
      "</small></b>";
    $("leakTotals").hidden = !scan && !done;
    $("meters").hidden = !scan && !done;
    $("pipeBench").hidden = scan || done;
    $("leakStep").innerHTML = [
      t("Find", "اكتشفي"),
      t("Repair", "أصلحي"),
      t("Test", "اختبري"),
    ]
      .map(
        (label, i) =>
          '<span class="' +
          (i < (scan ? 0 : phase === "repair" ? 1 : testing ? 2 : 3)
            ? "past"
            : i === (scan ? 0 : phase === "repair" ? 1 : 2)
              ? "present"
              : "") +
          '">' +
          format(i + 1) +
          " · " +
          label +
          "</span>"
      )
      .join("");
    $("meterNames").innerHTML =
      "<span>" +
      t("Building", "المبنى") +
      "</span><span>" +
      t("Plan", "الخطة") +
      "</span><span>" +
      t("Now", "الآن") +
      "</span>";
    names.forEach((name, i) => {
      const b = $("meter" + i);
      b.innerHTML =
        '<span><img alt="" src="' +
        thumbs[i] +
        '">' +
        name +
        "</span><b>" +
        format(normal[i]) +
        "</b><b>" +
        format(done ? normal[i] : live[i]) +
        "</b>";
      b.setAttribute("aria-pressed", String(selected === i));
      b.disabled = !scan;
    });
    if (!scan && !done) drawPipes();
    $("pipeLocation").textContent =
      names[branch] +
      t(
        testing ? " · Pressure test" : " · Valve closed",
        testing ? " · اختبار الضغط" : " · الصمّام مغلق"
      );
    $("pipeHint").textContent = t("Hint", "تلميح");
    $("pipeReset").textContent = t("Reset pipes", "إعادة الأنابيب");
    $("pipeHint").disabled = testing || trace(game).complete;
    $("pipeReset").disabled = testing;
    $("labGo").disabled = testing || (scan && selected !== branch);
    $("labGo").innerHTML =
      (scan
        ? t("Close valve", "أغلقي الصمّام")
        : done
          ? t("Back to results", "العودة إلى النتائج")
          : testing
            ? t("Testing…", "جارٍ الاختبار…")
            : t("Test repair", "اختبري الإصلاح")) + icon("arrow");
    $("labRetry").hidden = !done;
    $("labRetry").textContent = t("New leak", "تسرّب جديد");
    advice();
    document
      .querySelectorAll("#utilityMap [data-site]")
      .forEach(line =>
        line.classList.toggle(
          "chosenLine",
          Number(line.dataset.site) === slots[selected]
        )
      );
    document
      .querySelectorAll(".landmark")
      .forEach(tag =>
        tag.classList.toggle("meterTarget", Number(tag.dataset.id) === selected)
      );
  }
  $("labBack").onclick = leave;
  $("labGo").onclick = next;
  $("labRetry").onclick = restart;
  $("pipeHint").onclick = () => {
    help = game.route.find(i => game.tiles[i] !== game.solution[i]) ?? -1;
    failed = false;
    drawPipes();
    advice();
    if (help >= 0) $("pipe" + help).focus({ preventScroll: true });
  };
  $("pipeReset").onclick = () => {
    game.tiles = game.original.slice();
    help = -1;
    failed = false;
    drawPipes();
    $("pipeHint").disabled = false;
    advice();
  };
  for (let i = 0; i < 9; i++) {
    const b = document.createElement("button");
    b.id = "pipe" + i;
    b.onclick = () => turn(i);
    $("pipeTiles").append(b);
  }
  for (let i = 0; i < 3; i++) $("meter" + i).onclick = () => choose(i);
  return {
    begin,
    show,
    clear,
    reset,
    state,
    done: () => phase === "done",
    key(i) {
      if (phase === "scan" && i < 3) choose(i);
      else if (phase === "repair") turn(i);
    },
  };
}
