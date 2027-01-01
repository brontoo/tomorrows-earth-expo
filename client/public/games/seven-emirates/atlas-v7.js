(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target2) => (target2 = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target2, "default", { value: mod, enumerable: true }) : target2,
    mod
  ));
  function context2d(canvas) {
    try {
      return canvas.getContext("2d");
    } catch (e) {
      return null;
    }
  }
  function onMotionChange(callback) {
    if (reduce.addEventListener) reduce.addEventListener("change", callback);
    else if (reduce.addListener) reduce.addListener(callback);
  }
  function observeSize(callback) {
    if (typeof ResizeObserver === "function") return new ResizeObserver(callback);
    return { observe() {
      window.addEventListener("resize", callback);
    }, disconnect() {
      window.removeEventListener("resize", callback);
    } };
  }
  function cancelEffects(el) {
    if (el.getAnimations) el.getAnimations({ subtree: true }).forEach((a) => a.cancel());
  }
  for (const dialog of document.querySelectorAll("dialog")) {
    if (typeof dialog.showModal === "function") continue;
    Object.defineProperty(dialog, "open", { get() {
      return this.hasAttribute("open");
    } });
    dialog.showModal = () => dialog.setAttribute("open", "");
    dialog.close = () => dialog.removeAttribute("open");
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && dialog.open) {
        if (dialog.oncancel) dialog.oncancel(e);
        else dialog.close();
      }
    });
  }
  const paths = Array.from(document.querySelectorAll("#baseBorders path"), (el) => el.getAttribute("d"));
  const photos = ["media/m0.webp", "media/m1.webp", "media/m2.webp", "media/m3.webp", "media/m4.webp", "media/m5.webp", "media/m6.webp"];
  const $ = (s) => document.getElementById(s);
  const NS = "http://www.w3.org/2000/svg";
  const reg = [
    ["Abu Dhabi", "\u0623\u0628\u0648\u0638\u0628\u064A", "Troubled Waters", "\u0645\u064A\u0627\u0647 \u0639\u0643\u0631\u0629", "Paddle through the mangroves, rescue a sea turtle and trace the source of pollution.", "\u062C\u062F\u0651\u0641\u064A \u0628\u064A\u0646 \u0623\u0634\u062C\u0627\u0631 \u0627\u0644\u0642\u0631\u0645\u060C \u0648\u0623\u0646\u0642\u0630\u064A \u0633\u0644\u062D\u0641\u0627\u0629 \u0628\u062D\u0631\u064A\u0629 \u0648\u062A\u062A\u0628\u0651\u0639\u064A \u0645\u0635\u062F\u0631 \u0627\u0644\u062A\u0644\u0648\u0651\u062B.", "troubled-waters", 38.242, 5.052, "M12 21V7M12 14Q1 14 3 4Q12 3 12 14M12 11Q13 2 22 3Q22 12 12 11M3 21Q7 16 12 18Q16 16 21 21"],
    ["Dubai", "\u062F\u0628\u064A", "Power Under Pressure", "\u0627\u0644\u0637\u0627\u0642\u0629 \u062A\u062D\u062A \u0627\u0644\u0636\u063A\u0637", "Explore the office floors. Find wasted electricity and keep the building running.", "\u0627\u0633\u062A\u0643\u0634\u0641\u064A \u0637\u0648\u0627\u0628\u0642 \u0627\u0644\u0645\u0643\u0627\u062A\u0628 \u0648\u0627\u0643\u062A\u0634\u0641\u064A \u0647\u062F\u0631 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0639\u0645\u0644 \u0627\u0644\u0645\u0628\u0646\u0649.", "dubai-power-under-pressure", 128.038, -78.635, "M14 2L4 14H11L10 22L20 10H13Z"],
    ["Sharjah", "\u0627\u0644\u0634\u0627\u0631\u0642\u0629", "Waste Warriors", "\u0623\u0628\u0637\u0627\u0644 \u0627\u0644\u062A\u062F\u0648\u064A\u0631", "Sort waste safely, isolate batteries and turn a used plastic bottle into a new product.", "\u0627\u0641\u0631\u0632\u064A \u0627\u0644\u0646\u0641\u0627\u064A\u0627\u062A \u0648\u0627\u0639\u0632\u0644\u064A \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0627\u062A \u0648\u062D\u0648\u0651\u0644\u064A \u0632\u062C\u0627\u062C\u0629 \u0628\u0644\u0627\u0633\u062A\u064A\u0643\u064A\u0629 \u0645\u0633\u062A\u0639\u0645\u0644\u0629 \u0625\u0644\u0649 \u0645\u0646\u062A\u062C \u062C\u062F\u064A\u062F.", "sharjah-waste-warriors", 139.897, -93.724, "M8 7L11 2H13L17 9M12 8L17 9L19 4M18 12L21 17L20 19H12M15 16L12 19L15 22M8 19H3L2 17L6 10M2 11L6 10L8 14"],
    ["Ajman", "\u0639\u062C\u0645\u0627\u0646", "The Hidden World", "\u0627\u0644\u0639\u0627\u0644\u0645 \u0627\u0644\u062E\u0641\u064A", "Explore Masfout\u2019s mountain habitats. Discover how flowers, insects and other animals depend on each other.", "\u0627\u0633\u062A\u0643\u0634\u0641\u064A \u0645\u0648\u0627\u0626\u0644 \u0645\u0635\u0641\u0648\u062A \u0627\u0644\u062C\u0628\u0644\u064A\u0629 \u0648\u0627\u0643\u062A\u0634\u0641\u064A \u0643\u064A\u0641 \u062A\u0639\u062A\u0645\u062F \u0627\u0644\u0623\u0632\u0647\u0627\u0631 \u0648\u0627\u0644\u062D\u0634\u0631\u0627\u062A \u0648\u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A \u0639\u0644\u0649 \u0628\u0639\u0636\u0647\u0627.", "ajman-hidden-world", 148.479, -100.68, "M12 16C-1 27 1 11 6 12C-4 4 5 -3 12 10C19 -3 28 4 18 12C23 11 25 27 12 16ZM12 10V19M10 3L12 8L14 3"],
    ["Umm Al Quwain", "\u0623\u0645 \u0627\u0644\u0642\u064A\u0648\u064A\u0646", "The Pearl Diver\u2019s Secret", "\u0633\u0631\u0651 \u063A\u0648\u0651\u0627\u0635 \u0627\u0644\u0644\u0624\u0644\u0624", "Follow an old diver\u2019s journal to an oyster bed. Test the water and help the reef recover.", "\u0627\u062A\u0628\u0639\u064A \u0645\u0630\u0643\u0651\u0631\u0627\u062A \u063A\u0648\u0651\u0627\u0635 \u0625\u0644\u0649 \u0645\u062D\u0627\u0631 \u0627\u0644\u0644\u0624\u0644\u0624. \u0627\u0641\u062D\u0635\u064A \u0627\u0644\u0645\u064A\u0627\u0647 \u0648\u0633\u0627\u0639\u062F\u064A \u0641\u064A \u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0645\u0648\u0637\u0646 \u0627\u0644\u0645\u062D\u0627\u0631.", "umm-al-quwain-pearl", 156.731, -118.271, "M8 20L2 11C1 5 7 2 12 2S23 5 22 11L16 20ZM7 6L10 14M12 5V13M17 6L14 14M9 17A3 3 0 1 1 15 17A3 3 0 1 1 9 17"],
    ["Ras Al Khaimah", "\u0631\u0623\u0633 \u0627\u0644\u062E\u064A\u0645\u0629", "Before the Flood", "\u0642\u0628\u0644 \u0627\u0644\u0633\u064A\u0644", "Read the storm signs, guide campers to high ground and plan a safer route for floodwater.", "\u0631\u0627\u0642\u0628\u064A \u0645\u0624\u0634\u0631\u0627\u062A \u0627\u0644\u0639\u0627\u0635\u0641\u0629 \u0648\u0623\u0631\u0634\u062F\u064A \u0627\u0644\u0645\u062E\u064A\u0651\u0645\u064A\u0646 \u0625\u0644\u0649 \u0645\u0643\u0627\u0646 \u0645\u0631\u062A\u0641\u0639 \u0648\u062E\u0637\u0651\u0637\u064A \u0644\u0645\u0633\u0627\u0631 \u0622\u0645\u0646 \u0644\u0644\u0633\u064A\u0648\u0644.", "ras-al-khaimah-before-the-flood", 198.162, -144.059, "M1 19L10 4L19 19ZM14 10L17 7L23 19H19M6 12L9 11L11 13L14 11"],
    ["Fujairah", "\u0627\u0644\u0641\u062C\u064A\u0631\u0629", "Fujairah 2050", "\u0627\u0644\u0641\u062C\u064A\u0631\u0629 \u0662\u0660\u0665\u0660", "Design a coastal neighbourhood, protect its water supply and keep the lights on in a heatwave.", "\u0635\u0645\u0651\u0645\u064A \u062D\u064A\u0651\u0627\u064B \u0633\u0627\u062D\u0644\u064A\u0627\u064B \u0648\u0627\u062D\u0645\u064A \u0625\u0645\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u064A\u0627\u0647 \u0648\u062D\u0627\u0641\u0638\u064A \u0639\u0644\u0649 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621 \u062E\u0644\u0627\u0644 \u0645\u0648\u062C\u0629 \u0627\u0644\u062D\u0631\u0651.", "fujairah-2050", 234.588, -71.628, "M2 21H22M4 21V10L10 7V21M10 21V3L16 6V21M16 21V12H20V21M7 13V16M13 9V11M13 15V17"]
  ];
  const colors = ["#ffbe56", "#ff9252", "#c05a49", "#75e3c7", "#369ba0", "#b38363", "#b5c46c"];
  let ar = false;
  let sel = 0;
  let W;
  let H;
  let k;
  let base;
  let cx;
  let cy;
  let offsetX;
  let offsetY;
  let zoom = 1;
  let mode = "all";
  let anim;
  let view;
  let hover = -1;
  const t = (a, b) => ar ? b : a;
  const fmt = (x) => ar ? String(x).replace(/[0-9]/g, (v) => "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[v]) : x;
  const reduce = !Element.prototype.animate || !Element.prototype.getAnimations ? { matches: true } : matchMedia("(prefers-reduced-motion:reduce)");
  const compact = () => matchMedia("(max-width:960px), (orientation:portrait)").matches;
  const icon = (i) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + reg[i][9] + '"/></svg>';
  const nodes = [];
  const areas = [];
  const edges = [];
  const buttons = [];
  const links = [];
  const ctx = context2d(document.createElement("canvas"));
  function path(layer, d) {
    let p = document.createElementNS(NS, "path");
    p.setAttribute("d", d);
    $(layer).append(p);
    return p;
  }
  reg.forEach((r, i) => {
    const a = path("fills", paths[i]), e = path("edges", paths[i]);
    e.setAttribute("stroke", "#523625");
    e.setAttribute("stroke-width", "2.2");
    e.setAttribute("opacity", 0.79);
    areas.push(a);
    edges.push(path("gold", paths[i]));
    if (ctx && typeof Path2D === "function") {
      try {
        nodes[i] = new Path2D(paths[i]);
      } catch (e2) {
      }
    }
    for (let parent2 of ["markers", "list"]) {
      const el = document.createElement("button");
      el.onclick = () => {
        if ($("guide").open) $("guide").close();
        visit(i, true);
      };
      el.onmouseenter = () => {
        hover = i;
        tint();
      };
      el.onmouseleave = () => {
        hover = -1;
        tint();
      };
      $(parent2).append(el);
      (parent2 === "markers" ? buttons : links).push(el);
    }
  });
  function tint() {
    areas.forEach((a, i) => {
      a.setAttribute("fill", passportState[i] ? "#4adcac" : colors[i]);
      a.setAttribute("fill-opacity", sel === i ? i === 0 ? 0.26 : 0.64 : hover === i ? 0.44 : passportState[i] ? 0.36 : i === 0 ? 0 : 0.21);
      edges[i].setAttribute("stroke", sel === i ? "#ffedab" : "#fff6dc");
      edges[i].setAttribute("stroke-width", sel === i ? i === 0 ? 1.55 : 2.3 : 1.05);
      for (const b of [buttons[i], links[i]]) b.setAttribute("aria-pressed", String(sel === i));
    });
  }
  function pick(i, user) {
    sel = (i + 7) % 7;
    let r = reg[sel];
    $("photo").src = photos[sel];
    $("place").innerHTML = icon(sel) + r[ar ? 1 : 0];
    $("missionTitle").textContent = r[ar ? 3 : 2];
    $("task").textContent = r[ar ? 5 : 4];
    $("count").textContent = fmt("0" + (sel + 1) + " / 07");
    $("play").href = "https://tomorrows-earth-expo.vercel.app/games/" + r[6] + "/index.html";
    refreshBook();
    if (user && !reduce.matches) $(passportState[sel] ? "feature" : "photo").animate([{ opacity: 0.55, transform: "scale(1.06)" }, { opacity: 1, transform: "scale(1)" }], { duration: 500, easing: "ease-out" });
    tint();
    if (!view) return;
    if (user && mode !== "all" && (sel === 0 || mode === "free")) setView(sel === 0 ? "all" : "east");
    else draw();
  }
  function label(el, text) {
    $(el).title = text;
    $(el).setAttribute("aria-label", text);
  }
  function language() {
    const backLabel = t("Back to book", "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0643\u062A\u0627\u0628");
    label("bookReturn", backLabel);
    $("bookReturn").querySelector("span").textContent = backLabel;
    document.documentElement.lang = ar ? "ar" : "en";
    document.documentElement.dir = ar ? "rtl" : "ltr";
    $("markers").dir = ar ? "rtl" : "ltr";
    $("topos").dir = ar ? "rtl" : "ltr";
    $("brand").textContent = t("Tomorrow\u2019s Earth", "\u0623\u0631\u0636 \u0627\u0644\u063A\u062F");
    $("title").innerHTML = t("Seven <em>Emirates</em>", "\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A <em>\u0627\u0644\u0633\u0628\u0639</em>");
    $("intro").textContent = t("Choose an emirate to discover its mission.", "\u0627\u062E\u062A\u0627\u0631\u064A \u0625\u0645\u0627\u0631\u0629 \u0644\u0627\u0643\u062A\u0634\u0627\u0641 \u0645\u0647\u0645\u0651\u062A\u0647\u0627.");
    $("lang").textContent = t("\u0639\u0631\u0628\u064A", "English");
    $("lang").lang = ar ? "en" : "ar";
    $("info").querySelector("span").textContent = t("Map guide", "\u062F\u0644\u064A\u0644 \u0627\u0644\u062E\u0631\u064A\u0637\u0629");
    label("info", t("Map guide", "\u062F\u0644\u064A\u0644 \u0627\u0644\u062E\u0631\u064A\u0637\u0629"));
    $("all").querySelector("span").textContent = t("Full map", "\u0643\u0644 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A");
    $("east").querySelector("span").textContent = t("Northeast", "\u0627\u0644\u0634\u0645\u0627\u0644 \u0627\u0644\u0634\u0631\u0642\u064A");
    $("play").querySelector("span").textContent = t("Play mission", "\u0627\u0628\u062F\u0626\u064A \u0627\u0644\u0645\u0647\u0645\u0629");
    $("source").textContent = t("Map sources & accuracy", "\u0627\u0644\u0645\u0635\u0627\u062F\u0631 \u0648\u062F\u0642\u0651\u0629 \u0627\u0644\u062E\u0631\u064A\u0637\u0629");
    label("close", t("Close", "\u0625\u063A\u0644\u0627\u0642"));
    label("prev", t("Previous mission", "\u0627\u0644\u0645\u0647\u0645\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629"));
    label("next", t("Next mission", "\u0627\u0644\u0645\u0647\u0645\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629"));
    label("plus", t("Zoom in", "\u062A\u0643\u0628\u064A\u0631"));
    label("minus", t("Zoom out", "\u062A\u0635\u063A\u064A\u0631"));
    $("map").setAttribute("aria-label", t("UAE mission map. Drag to pan or use the arrow keys. Press 1 to 7 to select.", "\u062E\u0631\u064A\u0637\u0629 \u0645\u0647\u0645\u0627\u062A \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A. \u0627\u0633\u062D\u0628\u064A \u0623\u0648 \u0627\u0633\u062A\u062E\u062F\u0645\u064A \u0627\u0644\u0623\u0633\u0647\u0645 \u0644\u0644\u062A\u0646\u0642\u0651\u0644. \u0627\u062E\u062A\u0627\u0631\u064A \u0628\u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0645\u0646 \u0661 \u0625\u0644\u0649 \u0667."));
    $("guideTitle").textContent = t("Explore the UAE", "\u0627\u0633\u062A\u0643\u0634\u0641\u064A \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A");
    $("guideText").textContent = t("Select a region or its name. Drag or pinch the map, or use the arrow and + / \u2212 keys. Numbers 1\u20137 select missions. The seven mission buttons point to emirate capitals. Missions can take place elsewhere in the emirate.", "\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0646\u0637\u0642\u0629 \u0623\u0648 \u0627\u0633\u0645\u0647\u0627. \u0627\u0633\u062D\u0628\u064A \u0623\u0648 \u0642\u0631\u0651\u0628\u064A \u0628\u0625\u0635\u0628\u0639\u064A\u0646 \u0623\u0648 \u0627\u0633\u062A\u062E\u062F\u0645\u064A \u0627\u0644\u0623\u0633\u0647\u0645 \u0648\u0639\u0644\u0627\u0645\u062A\u064A + \u0648\u2212. \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0661\u2013\u0667 \u062A\u062E\u062A\u0627\u0631 \u0627\u0644\u0645\u0647\u0645\u0627\u062A. \u062A\u0634\u064A\u0631 \u0623\u0632\u0631\u0627\u0631 \u0627\u0644\u0645\u0647\u0645\u0627\u062A \u0627\u0644\u0633\u0628\u0639 \u0625\u0644\u0649 \u0639\u0648\u0627\u0635\u0645 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A \u0648\u0642\u062F \u062A\u0642\u0639 \u0627\u0644\u0645\u0647\u0645\u0629 \u0641\u064A \u0645\u0648\u0642\u0639 \u0622\u062E\u0631 \u062F\u0627\u062E\u0644 \u0627\u0644\u0625\u0645\u0627\u0631\u0629.");
    $("about").textContent = t("About this map", "\u0639\u0646 \u0627\u0644\u062E\u0631\u064A\u0637\u0629");
    $("notes").textContent = t("Educational concept. The seven land boundaries follow an ArcGIS layer credited to MOID, with records dated 2019. Cross-checked against geoBoundaries. Lambert conformal conic projection, north up. The sources differ near Manama. This map follows the MOID layer there. Elevation is shaded and dune patterns are illustrative. Islands and enclaves follow the source depiction. This is not an official boundary or maritime chart. The models illustrate the seven destinations and are not drawn to scale.", "\u062A\u0635\u0648\u0651\u0631 \u062A\u0639\u0644\u064A\u0645\u064A. \u062A\u0639\u062A\u0645\u062F \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0628\u0631\u064A\u0629 \u0644\u0644\u0625\u0645\u0627\u0631\u0627\u062A \u0627\u0644\u0633\u0628\u0639 \u0639\u0644\u0649 \u0637\u0628\u0642\u0629 \u0645\u0646\u0633\u0648\u0628\u0629 \u0644\u0648\u0632\u0627\u0631\u0629 \u062A\u0637\u0648\u064A\u0631 \u0627\u0644\u0628\u0646\u064A\u0629 \u0627\u0644\u062A\u062D\u062A\u064A\u0629 \u0628\u0633\u062C\u0644\u0627\u062A \u0645\u0624\u0631\u0651\u062E\u0629 \u0639\u0627\u0645 \u0662\u0660\u0661\u0669\u060C \u0648\u0642\u0648\u0631\u0646\u062A \u0628\u0628\u064A\u0627\u0646\u0627\u062A geoBoundaries. \u0625\u0633\u0642\u0627\u0637 \u0644\u0627\u0645\u0628\u0631\u062A \u0627\u0644\u0645\u062E\u0631\u0648\u0637\u064A \u0645\u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u0634\u0643\u0644\u060C \u0648\u0627\u0644\u0634\u0645\u0627\u0644 \u0625\u0644\u0649 \u0627\u0644\u0623\u0639\u0644\u0649. \u064A\u062E\u062A\u0644\u0641 \u0627\u0644\u0645\u0635\u062F\u0631\u0627\u0646 \u0642\u0631\u0628 \u0627\u0644\u0645\u0646\u0627\u0645\u0629\u060C \u0648\u0647\u0646\u0627 \u0627\u062A\u0651\u0628\u0639\u0646\u0627 \u0637\u0628\u0642\u0629 \u0627\u0644\u0648\u0632\u0627\u0631\u0629. \u0627\u0644\u062A\u0636\u0627\u0631\u064A\u0633 \u0645\u0638\u0644\u0651\u0644\u0629 \u0648\u0646\u0642\u0648\u0634 \u0627\u0644\u0643\u062B\u0628\u0627\u0646 \u062A\u0648\u0636\u064A\u062D\u064A\u0629. \u062A\u0638\u0647\u0631 \u0627\u0644\u062C\u0632\u0631 \u0648\u0627\u0644\u062C\u064A\u0648\u0628 \u0648\u0641\u0642 \u0627\u0644\u0645\u0635\u062F\u0631. \u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u063A\u064A\u0631 \u0631\u0633\u0645\u064A\u0629 \u0648\u0644\u0627 \u062A\u064F\u0628\u064A\u0651\u0646 \u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u0628\u062D\u0631\u064A\u0629. \u0627\u0644\u0645\u062C\u0633\u0651\u0645\u0627\u062A \u062A\u0648\u0636\u064A\u062D\u064A\u0629 \u0648\u0644\u0627 \u062A\u062E\u0636\u0639 \u0644\u0645\u0642\u064A\u0627\u0633 \u0627\u0644\u0631\u0633\u0645.");
    buttons.forEach((b, i) => {
      const name = reg[i][ar ? 1 : 0];
      links[i].innerHTML = "<i>" + icon(i) + "</i>" + name;
      b.innerHTML = '<span class="mini" aria-hidden="true"><img alt="" src="' + models[i] + '"><i></i></span><span>' + name + '</span><span class="earned" aria-hidden="true">\u2713</span>';
    });
    if (combined) portalLabels();
    pick(sel, false);
  }
  const P = (x, y) => [offsetX + (x - cx) * k, offsetY + (y - cy) * k];
  const clamp = (a, l, r) => Math.max(l, Math.min(a, r));
  const inv = (x, y) => [cx + (x - offsetX) / k, cy + (y - offsetY) / k];
  function target(kind) {
    const small = compact(), box = kind === "all" ? [-251, -210, 251, 215] : [81, -185, 251, -4];
    const l = small ? W * 0.04 : W * 0.323, r = small ? 0.96 * W : 0.949 * W, top = small ? Math.max(H * 0.235, W < 590 ? 144 : 174) : H * 0.103, bottom = small ? H * 0.865 : H * 0.896;
    const z = Math.min((r - l) / (box[2] - box[0]), (bottom - top) / (box[3] - box[1]));
    return { x: (box[0] + box[2]) / 2, y: (box[1] + box[3]) / 2, k: z, ox: (l + r) * 0.5, oy: (top + bottom) * 0.5 };
  }
  function setView(kind, immediate = false, custom = null) {
    cancelAnimationFrame(anim);
    mode = kind;
    $("map").classList.toggle("overview", kind === "all");
    $("all").setAttribute("aria-pressed", kind === "all");
    $("east").setAttribute("aria-pressed", kind === "east");
    const end = custom || target(kind), origin = view || end;
    let begin = performance.now();
    function step(now) {
      let u = immediate || reduce.matches ? 1 : Math.min(1, Math.max(0, (now - begin) / 620));
      const f = u * u * (3 - 2 * u);
      view = {};
      for (const a in end) view[a] = origin[a] + (end[a] - origin[a]) * f;
      draw(u < 1);
      if (u < 1) anim = requestAnimationFrame(step);
    }
    step(begin);
  }
  function resize() {
    W = $("map").clientWidth;
    H = $("map").clientHeight;
    base = target("all").k;
    setView(mode === "east" ? "east" : "all", true);
  }
  function draw(interpolating = false) {
    ({ x: cx, y: cy, k, ox: offsetX, oy: offsetY } = view);
    zoom = k / base;
    placeWeather();
    const [xx, yy] = P(-540, -310);
    const layer = $("world");
    if (!interpolating || !layer.dataset.resolution) {
      layer.style.width = 1080 * k + "px";
      layer.style.height = 620 * k + "px";
      layer.dataset.resolution = k;
    }
    layer.style.transform = "translate3d(" + xx + "px," + yy + "px,0) scale(" + k / Number(layer.dataset.resolution) + ")";
    const small = compact(), north = zoom > 1.45, txt = [], wire = [];
    function note(x, y, en, arab, cl = "country") {
      const [u, v] = P(x, y);
      if (u > W * (small ? 0.1 : 0.34) && u < W * 0.95 && v > H * (small ? 0.17 : 0.1) && v < H * 0.88)
        txt.push('<span class="' + cl + '" style="left:' + u + "px;top:" + v + 'px">' + t(en, arab) + "</span>");
    }
    const joint = small && W < 590;
    if (!north) {
      if (!joint && (!small || k > 1.1)) note(-119, -100, "Arabian Gulf", "\u0627\u0644\u062E\u0644\u064A\u062C \u0627\u0644\u0639\u0631\u0628\u064A", "water");
      if (!small && P(262, 0)[0] < W * 0.925) note(262, 0, "Gulf of Oman", "\u062E\u0644\u064A\u062C \u0639\u064F\u0645\u0627\u0646", "water");
      if (!joint) note(228, 42, "OMAN", "\u0639\u064F\u0645\u0627\u0646");
      if (!joint) note(-219, 178, "SAUDI ARABIA", "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629");
      if (!small) note(-42, 123, "RUB\u2019 AL KHALI", "\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062E\u0627\u0644\u064A", "sand");
    } else if (!joint) {
      note(227, -145, "OMAN", "\u0639\u064F\u0645\u0627\u0646");
      note(241, -15, "OMAN", "\u0639\u064F\u0645\u0627\u0646");
      if (P(265, -118)[0] < W * 0.925) note(265, -118, "Gulf of Oman", "\u062E\u0644\u064A\u062C \u0639\u064F\u0645\u0627\u0646", "water");
    }
    const mark = buttons.map((button, i) => {
      const [x, y] = P(reg[i][7], reg[i][8]);
      const visible = x > (small ? 0 : W * 0.307) && x < W - 6 && y > H * (small ? 0.14 : 0.065) && y < H * 0.925;
      if (button.hidden === visible) button.hidden = !visible;
      const width = button.offsetWidth, height = button.offsetHeight;
      return { x, y, width, height, i, button, visible };
    });
    const gap = (small ? 1 : 1.36) * Math.max(...mark.map((b) => b.height)) + Math.max(5, Math.min(H * 0.011, 14));
    let last = small ? Math.max(180, H * 0.2) : H * 0.105;
    for (const i of [5, 4, 3, 2, 1]) {
      const o = mark[i];
      if (!o.visible) continue;
      const d = [0, 0.6, 0.29, 0.08, -0.24, -0.3][i];
      let v = joint ? Math.max(129, H * 0.206) + (5 - i) * gap : Math.max(last, o.y + d * gap);
      if (!joint && !north) v = Math.max(last, mark[5].y - gap * 0.35 + (5 - i) * gap);
      const u = joint ? W * (0.45 - (5 - i) * 0.06) : o.x - (north ? 0.87 : 1.31) * gap - (5 - i) * gap * 0.29;
      o.v = v;
      o.u = clamp(u - o.width / 2, (small ? 8 : W * 0.314) + o.width / 2, W - o.width / 2 - 10);
      last = v + gap;
    }
    for (const o of mark) {
      if (!o.visible) continue;
      const { i, button: b, width: w, height: h, x, y } = o;
      if (i === 0) {
        o.u = x - (joint ? W * 0.15 : small ? -4 : 8);
        o.v = y + (joint ? 55 : gap * 1.7);
      }
      if (i === 6) {
        o.u = x + (joint ? -w / 3 : gap * 1.25);
        o.v = y + (joint ? north ? gap : gap * 2 : north ? 0 : gap * 0.76);
      }
      const u = clamp(o.u, w / 2 + (small ? 16 : 29), W - w / 2 - (small ? 13 : 40)), v = clamp(o.v, h / 2 + 10, H * 0.91 - h / 2);
      o.u = u;
      o.v = v;
      b.style.left = u + "px";
      b.style.top = v + "px";
      wire.push('<path d="M' + u + " " + v + " L" + x + " " + y + '"/><circle cx="' + x + '" cy="' + y + '" r="' + (joint ? 2.8 : 3.7) + '" class="' + (i === sel ? "beacon" : "") + '"/>');
      if (i === sel) wire.push('<circle class="halo" cx="' + x + '" cy="' + y + '" r="7"/>');
    }
    if (north) {
      let town2 = function(x, y, dx, dy, en, arab, id) {
        const [u, v] = P(x, y), name = t(en, arab), w = (name.length * size * 0.67 + 16) / 2, h = size + 3;
        const minX = small ? 8 : 0.316 * W;
        if (u < minX || u > W - 8 || v < (small ? 116 : H * 0.115) || v > H * 0.9) return;
        let a = clamp(u + Math.sign(dx) * (w + Math.abs(dx) * size), minX + w, W - w - 6), b = v + dy * size;
        if (b < (small ? 125 : H * 0.12) || b > H * (small ? 0.845 : 0.88) || used.some(([X, Y, A, B]) => Math.abs(X - a) < A + w && Math.abs(Y - b) < B + h)) return;
        used.push([a, b, w, h]);
        txt.push("<span " + (id >= 0 ? 'data-region="' + id + '" ' : "") + 'class="town ' + (sel === id ? "active" : "") + '" style="left:' + a + "px;top:" + b + 'px">' + name + "</span>");
        wire.unshift('<path class="fine" d="M' + u + " " + v + " L" + a + " " + b + '"/><circle cx="' + u + '" cy="' + v + '" r="2.45" class="' + (sel === id ? "beacon" : "") + '"/>');
      };
      var town = town2;
      const size = clamp(86e-4 * W, 10, 18);
      const used = mark.filter((m) => m.visible).map((m) => [m.u, m.v, m.width / 2 + 6, m.height / 2 + 6]);
      town2(211.628, -36.484, -2.3, -1.25, "Masfout", "\u0645\u0635\u0641\u0648\u062A", 3);
      town2(214.879, -35.426, 1.5, 1.9, "Hatta", "\u062D\u062A\u0651\u0627", 1);
      town2(202.811, -93.502, -2, -1.3, "Manama", "\u0627\u0644\u0645\u0646\u0627\u0645\u0629", 3);
      town2(236.289, -96.135, 1.8, -2.3, "Khor Fakkan", "\u062E\u0648\u0631\u0641\u0643\u0627\u0646", 2);
      town2(229.091, -87.043, -1.6, 1.6, "Nahwa", "\u0627\u0644\u0646\u062D\u0648\u0629", 2);
      town2(237.624, -65.034, 1.3, 2.1, "Kalba", "\u0643\u0644\u0628\u0627\u0621", 2);
      if (zoom > 3.2) town2(234.314, -87.905, 2, 0, "Madha \xB7 Oman", "\u0645\u062F\u062D\u0627\u0621 \xB7 \u0639\u064F\u0645\u0627\u0646", -1);
    }
    $("wires").innerHTML = wire.join("");
    $("topos").innerHTML = txt.join("");
    const km = [200, 100, 50, 25, 10, 5, 2, 1].find((v) => v * k < (small ? 64 : 120)) || 1;
    $("scale").firstElementChild.textContent = fmt(km) + t(" km", " \u0643\u0645");
    $("scale").lastElementChild.style.width = km * k + "px";
  }
  function pan(x, y, z = k) {
    z = clamp(z, base, base * 10);
    const a = (offsetX - (compact() ? 0 : W * 0.29)) / z, b = (W - offsetX) / z, up = offsetY / z, dn = (H - offsetY) / z;
    const bound = (x2, min, max) => min < max ? clamp(x2, min, max) : (max + min) / 2;
    setView("free", true, { ...view, x: bound(x, -475 + a, 475 - b), y: bound(y, -300 + up, 300 - dn), k: z });
  }
  function magnify(f, x = offsetX, y = offsetY) {
    let z = clamp(k * f, base, base * 10);
    const [u, v] = inv(x, y);
    if (z <= base) return setView("all");
    pan(u - (x - offsetX) / z, v - (y - offsetY) / z, z);
  }
  $("plus").onclick = () => magnify(1.5);
  $("minus").onclick = () => magnify(1 / 1.5);
  $("all").onclick = () => setView("all");
  $("east").onclick = () => setView("east");
  $("lang").onclick = () => {
    ar = !ar;
    language();
  };
  $("next").onclick = () => pick(sel + 1, true);
  $("prev").onclick = () => pick(sel - 1, true);
  $("source").onclick = $("info").onclick = () => {
    $("guide").showModal();
    $("guide").scrollTop = 0;
  };
  $("close").onclick = () => $("guide").close();
  $("guide").onclick = (e) => {
    if (e.target === $("guide") && !e.target.matches(":hover")) $("guide").close();
  };
  function hit(x, y) {
    const [u, v] = inv(x, y), point = $("lines").createSVGPoint();
    point.x = u;
    point.y = v;
    return areas.findIndex((area, i) => nodes[i] ? ctx.isPointInPath(nodes[i], u, v, "evenodd") : area.isPointInFill && area.isPointInFill(point));
  }
  function coord(e) {
    const r = $("map").getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }
  $("topos").onclick = (e) => {
    if (e.target.hasAttribute("data-region")) visit(+e.target.dataset.region, true);
  };
  const pointers = /* @__PURE__ */ new Map();
  let start;
  let drag = false;
  function pairs() {
    const [[x, y], [u, v]] = [...pointers.values()];
    return [(x + u) / 2, (y + v) / 2, Math.hypot(x - u, y - v)];
  }
  $("map").onpointerdown = (e) => {
    if (e.button !== 0 || e.target.closest("button,[data-region]")) return;
    cancelAnimationFrame(anim);
    if ($("world").dataset.resolution != k) draw();
    $("map").setPointerCapture(e.pointerId);
    start = coord(e);
    pointers.set(e.pointerId, start);
    drag = pointers.size > 1;
  };
  $("map").onpointermove = (e) => {
    const p = coord(e), old = pointers.get(e.pointerId);
    if (!old) {
      if (e.target.closest("[data-region]")) return;
      const i = e.target.closest("button") ? buttons.indexOf(e.target.closest("button")) : hit(...p);
      if (i !== hover) {
        hover = i;
        tint();
        $("map").style.cursor = i < 0 ? "grab" : "pointer";
      }
      return;
    }
    if (Math.hypot(p[0] - start[0], p[1] - start[1]) > 4) drag = true;
    if (pointers.size === 2) {
      const [x, y, r] = pairs();
      pointers.set(e.pointerId, p);
      const [u, v, s] = pairs();
      const z = clamp(k * s / Math.max(r, 1), base, base * 10);
      if (z === base) setView("all", true);
      else pan(cx + (x - offsetX) / k - (u - offsetX) / z, cy + (y - offsetY) / k - (v - offsetY) / z, z);
    } else if (drag) {
      pan(cx - (p[0] - old[0]) / k, cy - (p[1] - old[1]) / k);
      pointers.set(e.pointerId, p);
    }
  };
  $("map").onpointerup = (e) => {
    if (!drag && pointers.has(e.pointerId)) {
      const i = hit(...coord(e));
      if (i >= 0) visit(i, false);
    }
    pointers.delete(e.pointerId);
  };
  $("map").onpointercancel = $("map").onlostpointercapture = (e) => pointers.delete(e.pointerId);
  $("map").onpointerleave = () => {
    hover = -1;
    tint();
  };
  $("map").addEventListener("wheel", (e) => {
    if (compact() && !e.ctrlKey) return;
    e.preventDefault();
    magnify(Math.exp(-Math.min(100, Math.max(-100, e.deltaY)) * 37e-4), ...coord(e));
  }, { passive: false });
  document.addEventListener("keydown", (e) => {
    if (document.querySelector("dialog[open]") || !$("journey").hidden || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^[1-7]$/.test(e.key)) return pick(+e.key - 1, true);
    const keys2 = { ArrowUp: () => pan(cx, cy - 50 / k), ArrowDown: () => pan(cx, cy + 50 / k), ArrowLeft: () => pan(cx - 50 / k, cy), ArrowRight: () => pan(cx + 50 / k, cy), "+": $("plus").onclick, "=": $("plus").onclick, "-": $("minus").onclick, "0": $("all").onclick, Escape: $("all").onclick };
    if (Object.prototype.hasOwnProperty.call(keys2, e.key)) {
      e.preventDefault();
      keys2[e.key]();
    }
  });
  const models = ["media/model0.webp", "media/model1.webp", "media/model2.webp", "media/model3.webp", "media/model4.webp", "media/model5.webp", "media/model6.webp"];
  const clouds = ["media/cloud0.webp", "media/cloud1.webp"];
  const waterSamples = [[-80.35, -7.78, 3.03, 9.74], [-244.04, -4.54, -0.97, 10.38], [125.28, -88.36, -2.41, 4.07], [165.96, -127.26, -1.95, 1.59], [-246.71, -1.62, -1.25, 6.63], [239.83, -112.79, 0.3, 2.23], [291.67, 13.66, -0.6, 9.11], [-236.38, -24.08, -1.97, 12.41], [-100.53, 0.74, 1.83, 15.6], [-119.89, 8.68, -0.57, 4.89], [-59.74, -24.76, -1.17, 14.61], [-158.68, -49.09, 0.52, 3.09], [-201.22, -15.23, 0.22, 19.95], [271.6, -7.77, -0.55, 8.95], [101.41, -85.72, -2.84, 13.17], [14.3, -67.71, 2.07, 13.63], [-135.43, 19.91, 0.18, 1.9], [96.23, -144.5, 2.27, 8.94], [-152.1, -23.18, 2.24, 10.39], [-238.74, -165.97, -0.79, 9.24], [264.47, -39.55, -0.52, 15.9], [-136.41, -27.71, 0.46, 9.6], [-118.81, -45.49, 2.52, 3.73], [328.39, 38.84, -0.92, 18.96], [-158.38, -51.91, -0.24, 3.05], [271.39, -22.46, -0.51, 15.87], [-64.88, -38.99, -1.27, 26.6], [244.53, -100.14, -0.1, 6.84], [249.2, -185.31, -0.24, 1.51], [-200.94, 19.98, -1.44, 5.74], [311.05, 37.7, -0.89, 9.07], [239.64, -104.48, -0.17, 1.97], [124.84, -83.75, -2.79, 2.49], [-99.23, -15.04, -2.99, 2.76], [-184.25, -16.23, -2.33, 16.25], [-118.57, -80.77, -2.15, 8.08], [138.98, -133.99, -2.51, 21.58], [-154.58, -29.18, 2.68, 8.64], [94.13, -165.11, -2.14, 13.61], [261.65, -29.71, -0.17, 10.24], [-105.83, -46.69, 0.17, 9.59], [-229.75, -28.57, -2.36, 12.6], [118.12, -135.52, 0.9, 20], [-235.67, -66.39, 0.11, 5.37], [256.11, -71.75, -0.09, 18.52], [-84.09, -32.61, 0.7, 11.69], [-236.6, -66.39, 0.1, 4.45], [239.92, -83.54, 0.16, 1.92], [-218.53, -16.24, 1.02, 4.04], [-134.64, 17.45, -0.16, 2.63], [-121.19, -66.57, 2.52, 9.05], [-234.79, -61.77, -0.12, 6.62], [113.7, -94.96, -1.95, 9.98], [-121.24, 13.46, 0.61, 3.38], [-131.43, -45.71, 2.92, 14.97], [194.58, -150.74, -2.22, 3.77], [-168.28, -50.23, 2.93, 6.21], [30.53, -13.05, -2.23, 11.91], [-241.22, 0.55, -0.83, 8.44], [257.24, -40.68, -0.46, 10.43], [-200.98, 20.87, -1.43, 4.85], [-49.57, 18.93, -0.28, 13.77], [-242.87, -99.09, 0.08, 7.27], [74.69, -45.15, -1.95, 3.94], [213, -190.88, -2.61, 2.63], [-83.9, -65.47, -1.14, 23.29], [303.37, 40.64, -0.89, 1.95], [273.33, -24.49, -0.5, 18.55], [-176.15, 11.34, 2.46, 5.33], [-235.36, -143.33, -0.07, 5.98], [10.17, 14.58, -2.1, 6.04], [-160.96, -6.1, -0.28, 8.72], [-147.01, -38.52, -1.76, 4.43], [-99.68, -7.29, 1.99, 7.73], [-233.32, -133.36, 0.33, 9.17], [96.09, -63.85, -1.45, 1.69], [307.44, 42.71, -0.87, 2.89], [-4.31, 2.05, -2.01, 24.54], [196.3, -166.5, -2.95, 8.85], [-253.32, 12.81, 2.47, 5.21], [-230.57, 18.63, -2.04, 3.79], [-102.5, 13.77, -0.37, 8.08], [109.84, -68.77, -3.12, 1.99], [-228.14, -6.72, -0.02, 4.12], [-245.94, -173.93, -1.24, 11.92], [-249.73, 18.12, -1.16, 4.51], [2.48, -96.45, -2.47, 22.52], [253.72, -179.75, -0.07, 6.57], [85.13, -48.46, -2.65, 4.03], [-159.87, 2.21, 0.25, 9.62], [-145.46, -49.26, -1.44, 15.1], [75.35, -159.29, -2.9, 26.57], [267.39, -49.28, -0.46, 23.36], [181.57, -152.97, -2.5, 15.31], [-153.62, -39.14, -2.51, 8.79], [-31.33, 18.98, -2, 10.9], [4.9, 9.66, -2.21, 13.06], [-118.76, -35.34, 1.82, 12.54], [-30.62, 15.44, -1.86, 13.97], [247.43, -40.83, -0.46, 1.73], [-96.97, -67.26, 0.27, 16.63], [-176.15, -57.04, -2.81, 14.6], [305.77, -189.34, 2.36, 11.83], [-101.93, -16.93, -2.75, 5.88], [-69.4, 19.44, -1.73, 1.39], [331.48, -126.23, 1.71, 19.46], [-221.23, -17.97, 1.8, 1.75], [-224.15, 1.63, 0.37, 5.92], [112.14, -94.91, -2.04, 10.59], [-172.99, -9.9, -1.86, 4.59], [-139.61, -14.1, 1.25, 18.15], [-10.36, 17.56, -1.16, 8.51], [118.47, -155.01, -0.21, 13.28], [324.85, -141.46, 2.54, 8.65], [240.24, -135.12, 0.69, 9.56], [243.23, -84.55, 0.16, 5.06], [15.39, 8.78, -2.36, 6.36], [146.76, -125.78, -2.67, 10.63], [267.34, -183.78, 0.05, 19.53], [-233.44, 1.62, 2.67, 3.5], [-166.98, -6.22, -0.67, 3.42], [-237.96, -73.04, 0, 2.54], [-6.86, 21.81, -0.66, 7.13], [-65.3, 4.4, 2.78, 1.33], [278.18, 7.42, -0.72, 2.89], [-120.88, -43.89, 2.51, 6.35], [20.35, -93.24, -1.67, 9.95], [198.07, -164.95, -3.12, 6.93], [-112.2, 19.64, -0.63, 2.17], [-87.96, -65.18, -1.28, 21.6], [-173.44, -10.26, -1.92, 5.08], [-148.18, -63.67, -0.69, 17.75], [-72.59, 19.35, -1.83, 1.75], [38.05, 20.41, 2.61, 3.06], [111.79, -84.48, -2.68, 3.01], [-195.52, 12.89, -1.16, 14.12], [190.99, -142.69, -2.42, 1.56], [-85.75, -24.67, -0.77, 13.86], [41.81, -10.49, -2.36, 5.08], [140.05, -113.42, -2.67, 10.06], [-242.33, -127.99, 0.18, 3.71], [245.55, -115.56, -0.01, 7.39], [-59.71, -8.77, 0.2, 5.86], [24.34, 2.73, -2.41, 4.79], [-49.76, 12.97, 0, 12.24], [-181.12, 5.2, 2.76, 9.09], [-60.26, 15.05, 0.87, 2.69], [-221.56, -30.33, -1.66, 10.54], [258.5, -89.72, 0.19, 19.34], [-179.46, 2.26, 2.73, 6.2], [-238.68, -132.18, 0.53, 4.88], [-84.54, -38.35, 0.44, 8.23], [89.2, -157.84, -2.76, 12.91], [58.34, -2.8, -1.88, 1.8], [175.76, -150.54, -1.9, 14.82], [-152.83, -35.92, -2.76, 6.47], [-161.87, -14.06, -0.8, 12.51], [-44.32, 17.79, -1.36, 15.38], [173.26, -140.51, -2.44, 8.19], [-90.83, 7.55, -1.42, 9.73], [-106.88, -66.89, 0.66, 7.76], [-109.61, -62.36, 1.22, 9.9], [-127.74, 23.49, 1.05, 4.81], [-83.75, -40.87, 0.12, 8.3], [241.21, -57.9, -0.38, 1.44], [-256.59, -176.77, -0.72, 8.26], [307.97, -178.5, 2.96, 8.73], [-90.57, -43.95, -0.56, 1.95], [-245.91, -35.08, 0.28, 8.28], [-102.64, -19.06, -2.52, 7.55], [-229.78, -9.26, 0.62, 1.29], [127.6, -178.29, 1.72, 16.22], [-121.79, -85.31, -2.16, 13.64], [120.18, -116.81, -2.32, 26.86], [99.42, -147.14, 2.12, 4.93], [-158.21, -41.74, 1.21, 9.36], [-108.31, -46.52, 0.21, 7.18], [55.58, -19.49, -2.4, 3.12], [-119.25, -42.71, 2.21, 5.98], [-86.67, 14.47, -0.5, 6.27], [-122.8, -56.09, -2.35, 9], [-262.01, -179.63, -0.01, 3.49], [125.87, -92.57, -2.19, 6.84], [107.57, -66.67, 2.84, 4.47], [270.42, -34.35, -0.24, 19.78], [45.39, -20.79, -2.19, 9.6], [-117.74, 17.84, 2.29, 3.7], [269.69, -34.94, -0.25, 19.21], [-215.86, 9.36, 0.02, 16.96], [-205.19, -33.56, -0.73, 20.69], [47.01, -26.3, -2.12, 13.28], [24.9, -1.36, -2.39, 6.34], [-162.95, 8.49, 0.15, 8.15], [98, -61.9, -0.8, 1.5], [-243.2, -162.45, -0.79, 3.6], [-236.28, -154.18, -0.14, 6.41], [-230.08, 8.87, 1.56, 8.7], [246.03, -174.97, 0.91, 1.94], [-161.4, -48.91, 1.52, 1.6], [-62.31, -21.47, -1.24, 10.63], [-99.48, 14.89, -2.64, 6.45], [-77.6, 16.88, -1.48, 5.31], [50.55, -8.28, -0.55, 1.42], [-222.92, -121.71, 0.53, 23.77], [104.46, -92.2, -2.45, 13.51], [-88.87, -59.37, -1.25, 15.78], [-232.87, 21.87, -0.95, 2.35], [-235.86, -62.36, -0.02, 5.65], [-241.2, -127.05, 0.2, 5.01], [-211.72, -18.01, 0.18, 9.1], [-242.87, -161.51, -0.79, 3.16], [245.08, -54.32, -0.27, 4.29], [-58.47, 23.97, -0.88, 5.25], [107.66, -73.99, -2.5, 5.83], [-93.49, -15.56, -0.24, 2.25], [206.26, -177.02, -2.18, 4.4], [313.02, 45.28, -0.88, 4.43], [-62.79, 17.65, 1.49, 4.49], [204.26, -173.78, -3.01, 4.43], [163.34, -128.18, -1.69, 3.18], [-168.86, -5.15, -0.71, 1.27], [-239.92, -12.75, -2.94, 7.99], [-112.21, -37.23, 1.25, 10.84], [-50.11, 17.28, 0.34, 12.64], [-65.55, -0.93, -0.48, 1.92], [-108.28, 15.17, -0.54, 2.22], [23.66, -59.95, 1.59, 19.06], [251.64, -33.98, -0.7, 2.33], [-198.26, 15.73, -1.26, 10.5], [296.88, 11.07, -0.56, 14.9], [240.05, -83.21, 0.14, 2.05], [71.4, -42.82, -2.83, 4.83], [-74.59, -16.67, -2.49, 6.61], [271.32, -23.86, -0.51, 16.48], [104.68, -132.16, 1.52, 18.7], [-163.52, -49.42, 2.45, 2.2], [-108.77, -69.58, 0.45, 4.72], [134.3, -100.37, -2.44, 5.25], [322.49, -159.86, 2.86, 5.02], [260.42, -150.15, 0.56, 19.19], [263.42, -156.92, 0.3, 18.77], [-219.29, 22.15, -0.34, 6.64], [-114.74, -69.2, 1.97, 2.69], [304.23, -180.17, 3.13, 12.27], [-121.75, -67.32, 2.62, 9.11], [-140.32, 9.75, 2.74, 3.09], [-250.17, -168.89, -1.37, 5.84], [-216.44, -10.32, 1.15, 10.25], [62.65, -18.01, 0.05, 1.26], [190.32, -142.51, -2.47, 1.91], [-219.15, -15.56, 1.22, 4.38], [290.3, 21.69, -0.45, 3.76], [-219.39, -22.81, -1.18, 3.24], [-63.05, 1.3, -0.87, 2.23], [-230.2, -5.63, -1.28, 2.22], [310.82, -181.42, -2.97, 5.79], [-83.65, 17.15, -1.92, 3.75], [326.17, -137.37, 2.15, 10.69], [110.77, -164.59, -0.98, 11.37], [-235.55, -72.85, 0, 4.95], [-175.79, -21.53, -1.82, 16.55], [-54.28, -1.64, -0.52, 10.64], [326.52, -140.4, 2.32, 8.07], [238.62, -148.28, -0.08, 1.79], [306.56, 16.21, -0.39, 20.84], [-233.56, -46.01, 0.52, 12.04], [100.05, -154.31, -2.59, 1.59], [105.33, -76.71, 3.02, 8.73], [-132.88, -39.3, -0.46, 13.51], [-161.44, -71.78, -1.54, 19.29], [316.78, -156.8, 2.85, 11.35], [-175.16, -5.03, -2.67, 2.11], [-227.75, -74.62, 0, 12.75], [-218.98, -74.12, 0, 21.52], [-63.99, -25.32, -1.22, 13.49], [-104.69, -15.28, -3.06, 8.21], [0.77, 11.49, -2.21, 13.88], [81.24, -45.31, -2.69, 4.17], [-129.44, 10.87, -3.13, 3.44], [-136, 21.03, 0.47, 1.69], [-178.84, -12.1, -2.27, 9.58], [-78.89, -27.8, -2.11, 17.9], [146.49, -114.05, -2.46, 5.58], [84.71, -55, 3.14, 3.12], [-138.52, -25.73, 0.69, 8.82], [-180.62, 10.87, 2.82, 9.08], [-99.5, -28.69, 2.44, 13.1], [-72.66, 0.77, 2.89, 5.2], [-146.62, 12.67, -2.34, 3.38], [-243.34, -109.48, -0.33, 7.11], [-254.9, -177.49, -0.65, 10.01], [-201.19, 14.76, -1.52, 10.92], [-136.24, -5.74, -1.52, 14.1], [240.84, -120.12, -0.13, 4.39], [246.37, -168.32, 0.17, 3.93], [42.27, -32.47, -2.16, 21.04], [35.39, -81.08, -0.08, 11.53], [259.94, -176, 0.24, 13.16], [112.17, -129.46, 1.28, 22.66], [-140.28, -39.51, -0.83, 7.48], [179.49, -139.81, -1.86, 3.46], [-191.74, -9.78, -2.73, 19], [35.17, -15.15, -1.88, 11.37], [-235.21, -145.79, -0.12, 6.45], [240.57, -181.91, -1.41, 2.9], [-107.53, -74.56, -0.16, 5.54], [61.14, -7.77, 0.01, 1.48], [-121.29, 9.23, -0.65, 3.43], [125.34, -82.5, -2.77, 1.78], [249.88, -48.23, -0.42, 7.23], [29, 0.07, -1.99, 2.7], [-221.28, -83.46, -0.05, 19.25], [-132.72, -5.87, -1.28, 14.83], [-86.11, -41.54, 0.05, 5.9], [-173.83, 6.32, -2.87, 2.17], [258.84, -109.1, 0.06, 21.34], [-72.64, -7.65, 2.7, 2.3], [-164.66, 23.02, 0.98, 16.28], [-162.48, -1.79, -0.01, 6.52], [246.02, -108.05, 0.07, 8.64], [155.75, -151.86, -2.07, 27.63], [108.14, -86.38, -2.68, 7.13], [-243.24, 9.95, -1.17, 2.42], [104.65, -187.29, 2.63, 11.08], [22.45, -76.37, 1.91, 3.05], [-244.49, -101.36, 0.09, 5.46], [243.27, -53.86, -0.26, 2.43], [-241.43, -93.4, -1.27, 4.62], [50.08, -40.54, -2.39, 20.14], [-131.2, -54.61, -2.78, 15.36], [-62.47, -22.86, -1.17, 11.92], [238.97, -97.55, -1.13, 1.31], [235.85, -142.83, 0.51, 1.79], [-249, -122.16, 0.08, 3], [-94.61, -24.77, -1.43, 9.71], [247.15, -148.64, 0.57, 9.81], [277.99, -0.58, -0.79, 8.06], [-252.86, -19.07, -0.34, 6.78], [5.91, 1.65, -2.43, 18.16], [54.85, -25.89, -2.15, 8.39], [-130.17, -34.03, -0.09, 14.57], [28.76, -57.9, 1.35, 21.63], [-171.22, 16.6, 1.55, 8.43], [-240.36, -126.82, 0.21, 5.87], [-126.77, 18.74, 0.1, 3.45], [147.32, -186.29, 0.48, 17.45], [83, -161.37, -2.71, 20], [-91.4, -10.11, 0.85, 6.49], [20.2, -87.91, -1.81, 4.71], [4.73, -84.54, -2.94, 15.41], [89.16, -152.31, 3.1, 12.01], [-111.36, 13.68, -1.97, 2.91], [-68.15, 18.2, -1.67, 2.3], [-113.84, 14.24, -0.19, 2.04], [-195.3, 4.62, -2.49, 21.89], [-4.86, 12.47, -1.03, 15.62], [19.45, 9.28, -1.94, 3.79], [-259.66, -2.5, 0.63, 3.31], [295.72, 25.24, -0.74, 7.06], [-222.18, -21.83, -2.19, 2.5], [14.44, -55.43, 1.83, 25.06], [277.13, -13.88, -0.51, 16.76], [-57.57, 6.58, 0.33, 6.39], [48.24, -20.52, -2.18, 7.98], [-249.22, 1.85, -1.61, 2.81], [186.45, -143.28, -1.9, 4.98], [-176.48, -44.52, 2.7, 15.85], [111.27, -73.32, -2.28, 2.75], [-136.78, -75.7, -3.06, 22.53], [-173.33, -52.24, 3.13, 10.99], [-239.81, -152.77, -0.11, 2.72], [-86.77, 16.81, -0.68, 5.4], [12.02, -74.47, 2.52, 10.03], [40.79, 20.71, 2.31, 1.5], [-81.01, -4.05, 2.71, 11.4], [252.9, -160.01, 0.32, 7.81], [247.79, -166.15, -1.02, 4.31], [292.69, 12.21, -0.66, 10.79], [-27.94, 20.83, -1.73, 8.1], [-123.1, 2.45, -1.27, 8.61], [-250.18, -0.21, -1.74, 4.95], [308.17, -154.95, 2.27, 18.84], [120.54, -101.26, -1.46, 15.35], [-134.88, -1.98, -1.37, 10.53], [135.17, -185.75, 1.2, 9.21], [-169.22, -7.37, -0.93, 2.64], [80.63, -68.5, -2.36, 12.52], [58.12, -21.43, -2.12, 2.96], [-114.65, -56.91, -1.37, 7.4], [263.04, -172.09, 0.42, 17.38], [-103.44, -81.17, -0.63, 12.09], [-7.29, 18.24, -0.97, 9.44], [128.87, -111.04, -2.18, 16.89], [-255.45, 13.22, -1.35, 5.29], [276.98, 3.68, -0.7, 4.38], [41.79, -20.14, -2.48, 11.65], [-221.16, 1.16, 0.19, 8.67], [-261.05, -181.39, -0.23, 4.58], [-216.37, -15.77, 0.74, 5.8], [256.87, -90.37, 0.17, 17.62], [-192.08, 20.82, -0.53, 10.31], [-259.92, 16, -1.33, 1.61], [-152.01, -31.47, 2.86, 5.4], [-244.51, 4.97, -0.75, 2.96], [-234.02, -31.84, -2.4, 17.95], [243.78, -52.45, -0.25, 2.52], [126.89, -103.24, -2.54, 12.84], [-121.13, -87.07, -2.06, 14.81], [-134.55, -14.75, 0.99, 19.78], [-253.35, -184.98, -0.36, 13.01], [-87.56, -55.85, -1.1, 13.03], [-180.58, 9.54, 2.97, 8.71], [-54.21, 18.98, 0.65, 9.82], [-180.44, -5.17, -2.71, 6.81], [-100.8, -73.2, 0, 12.2], [-169.11, 14.05, 1.21, 6.29], [24.1, -1.73, -2.43, 7.18], [106.98, -175.67, 1.98, 18.52], [248.5, -122.13, -0.19, 12], [277.88, -9.55, -0.86, 14.75], [310.37, -179.39, 3.01, 6.2], [106.57, -141.78, 1.41, 9.43], [235.42, -135.87, 0.88, 5.6], [-99.77, -12.66, 2.68, 3.67], [-123.4, 5.32, -1.25, 5.81], [-233.16, -91.12, -0.4, 9.24], [-161.1, -11.95, -0.72, 11.59], [-149.69, -35.16, -2.65, 3.3], [13.2, -77.31, 2.68, 7.58], [189.78, -172.78, -2.66, 17.17], [19.72, -65.69, 1.79, 13.99], [259.48, -31.5, -0.23, 8.47], [-184, 2.55, 2.78, 10.55], [-234.71, -45.98, 0.54, 11.07], [-103.87, -64.59, 0.66, 11.55], [258.44, -169.45, 0.07, 14.65], [117.11, -177.85, 1.39, 15.08], [-102.19, -41.66, 2.98, 7.12], [-95.83, -67.28, 0.25, 17.72], [-166.31, -18.52, -1.21, 13.89], [133.52, -153.02, -0.05, 27.9], [-129.39, -73.96, -3.13, 15.05], [312.1, -186.74, -2.51, 6.5], [132.7, -96.11, -2.82, 4.8], [-232.95, 0.19, 2.99, 2.62], [-173.82, -56.58, -2.79, 12.24], [178.79, -146.28, -1.74, 9.93], [147.55, -116.89, -2.66, 6.1], [-229.94, -29.27, -2.34, 13.23], [37.57, 14.3, -1.11, 2.81], [-106.64, 15.97, -0.1, 3.55], [82.39, -50.65, 2.86, 5.81], [49.66, -9.28, -0.76, 1.38], [305.19, -169.29, 2.82, 14.22], [-234.77, 4.98, 2.32, 6.66], [-233.51, -46.39, 0.5, 11.9], [-101.11, -34.33, 2.3, 9.41], [-82.85, -6.15, 2.93, 12.47], [143.5, -128.21, -2.64, 14.64], [-104.27, -78.58, -0.49, 10.01], [133.75, -187.31, 1.31, 7.28], [-117.32, -38.86, 1.76, 8.8], [-164.53, -44.64, 2.04, 6.6], [137.86, -128.9, -2.71, 20], [-133.36, -21.32, 0.7, 15.61], [109.67, -89.37, -2.41, 7.69], [-221.95, -167.57, -0.46, 24.01], [-235.18, -101.55, -0.46, 14.66], [-108.46, -22.64, -2.55, 14.38], [28.36, 11.1, -2.66, 1.31], [301.2, -152.84, 2.42, 25.25], [149.38, -111.59, -2.63, 1.86], [13.22, 16.44, -2.01, 2.94], [-194.77, 20.58, -0.71, 8.26], [-250.12, -27.19, 0.48, 6.66], [77.32, -54.04, 3.14, 10.51], [305.08, -159.53, 2.56, 18.08], [262.57, -11.61, -0.51, 2.94], [-253.94, -28.82, 0.55, 2.52], [142.11, -105.91, -2.38, 3.99], [-71.92, -15.52, -2.3, 3.85], [21.07, -76.3, 1.64, 3.37], [-169.24, 6.71, 0.04, 1.76], [265.24, -177.62, 0.09, 18.14], [22.28, -4.91, -2.33, 10.7], [-70.51, -6.06, 1.91, 1.53], [-177.75, -44.31, 2.72, 17.09], [-254.16, -19.12, 0.06, 5.67], [-228.47, -8.68, 0.65, 2.7], [-167.22, -47.61, 2.56, 6.28], [-59.8, -13.74, -0.44, 6.18], [35.53, -5.87, -2.19, 3.16], [-38.14, 18.06, -2.12, 15.34], [-252, -165.13, -1.47, 1.96], [-151.37, 1.89, -2.11, 14.89], [106.11, -103.84, -2.09, 21.3], [-149.87, -38.8, -2.18, 5.87], [-122.39, -89.49, -2.06, 17.54], [-207.43, 19.38, -2.23, 8.35], [175.89, -139.83, -2.47, 5.65], [-222.76, -22.59, -2.21, 3.46], [-224.79, -95.77, -0.45, 18.79], [73.64, -56.64, -3.1, 14.2], [-106.16, -14.59, -3.13, 9.66], [54.34, -10.3, -0.44, 1.76], [108.93, -135.25, 1.37, 16.25], [106.89, -72.65, -2.69, 5.83], [82.05, -45.36, -2.59, 3.49], [-188.9, -49.97, 3.05, 26.67], [-265.81, 14.14, -2.01, 3.52], [-48.9, -28.57, -0.8, 23.93], [305.91, 26.05, -0.73, 14.19], [-125.85, 5.28, -1.6, 5.39], [-6.47, 5.61, -1.21, 21.05], [-128.99, -27.12, 0.34, 16.63], [243.34, -155.95, 0.21, 3.34], [253.47, -153.22, 0.65, 11.71], [-62.44, -12.83, -0.49, 3.41], [-241.43, -40.12, 0.46, 9.1], [261.55, -16.76, -0.51, 4.49], [155.69, -135.84, -2.1, 12.77], [-241.63, -155.73, -0.26, 1.39], [22.16, 4.58, -2.61, 5.52], [248.36, -172.13, 0.78, 5.62], [141.61, -104.39, -2.62, 3.58], [241.36, -111.6, 0.07, 4.02], [-77.51, -34.19, 0.49, 16.38], [178.34, -137.86, -2.47, 2.51], [-256.96, -24.23, 0.16, 1.5], [-103.19, -28.33, -2.66, 15], [-174.57, 6.39, -2.87, 2.8], [106.37, -148.88, 1.28, 2.39], [-206.87, 16.74, -2.08, 10.25], [-109.25, -71.77, 0.04, 3.75], [134.17, -97.22, -2.8, 3.54], [61.46, -43.31, -2.52, 13.08], [-240.52, -56.93, 0.24, 2], [118.55, -152.37, -0.07, 12.92], [14.29, -70.76, 2.2, 11.06], [8.52, -86.93, -2.75, 12.43], [316.71, -161.38, 2, 8.74], [-246.51, -29.88, 0.28, 9.12], [239.29, -80.07, 0.09, 1.64], [126.81, -161.68, -0.34, 22.97], [-173.96, -5.62, -2.3, 1.47], [-98.28, -10.48, 2, 4.24], [-146.12, 13.19, -2.34, 2.66], [-235.82, -135.54, 0.13, 6.23], [-216.61, -147.91, -0.12, 25.15], [77.71, -49.55, -1.38, 8.2], [-222.45, 21.86, -0.47, 3.84], [-227.08, -0.18, 0.15, 2.61], [100.98, -170.23, -1.77, 15.2], [300.83, 24.81, -0.72, 11.21], [-259.69, -183.11, -0.44, 6.44], [248.56, -79.48, 0.09, 10.93], [-235.63, -139.46, 0.23, 6.12], [37.58, 11.97, 1.9, 1.3], [69.3, -33.7, -2.64, 1.68], [-168.94, 8.49, 0.3, 2.28], [-55.33, -28.71, -1.04, 20.13], [-227.11, -53.63, 0.43, 15.43], [288.65, 21.8, -0.47, 2.23], [-246, 4.97, -1.14, 2.13], [-134.43, 18.87, 0.1, 2.74], [242.29, -120.42, -0.2, 5.81], [147.41, -114.68, -2.61, 5.12], [-260.57, -171.7, -0.36, 2.16], [-240.39, -91.44, -0.84, 3.45], [-241.44, -56, 0.26, 1.32], [25.31, -79.27, 0.01, 1.31], [-139.68, -8.3, -1.7, 16.78], [-247.51, -10.44, 0.08, 6], [308.17, 40.48, -0.91, 5.1], [-94.5, -81.87, -0.42, 20.24], [-76.64, -7.82, 2.98, 6.05], [-176.31, -30.28, -3.1, 25.05], [160.77, -126.57, -2.14, 2.23], [-128.77, -59.72, -2.46, 15.86], [-84.15, -9.89, 0.77, 12.59], [177.71, -143.78, -1.94, 7.8], [-242.25, -108.65, -0.26, 7.88], [-56.69, 18.96, 0.84, 7.98], [242.93, -128.97, -0.73, 8.66], [156.45, -137.48, -2, 13.88], [21.09, -4.9, -2.39, 11.53], [58.74, -26.45, -2.98, 5.68], [-106.42, -25.85, -2.34, 14.92], [-95.03, 17.57, -2.72, 1.28], [173.88, -137.38, -2.54, 5.63], [-248.57, 14.44, 2.84, 4.23], [-203.2, -13.03, 0.36, 18.69], [-202.97, 22.45, -1.9, 3.41], [-164.92, -2.18, -0.04, 4.08], [35.3, -62.97, 0.96, 19.61], [-117.25, -74.68, -2.87, 3.04], [235.24, -141.74, 0.46, 1.75], [-90, 1.35, -1.3, 15.99], [-166.76, 17.09, 1.1, 10.03], [-147.11, 18.56, -3.05, 1.28], [-59.82, -17.95, -0.86, 8.72], [-259.47, -3.21, 0.7, 3.01], [-240.17, -55.56, 0.25, 2.66], [-159.99, -50.83, 0.04, 1.34], [-245.72, -39.84, 0.78, 5.74], [210.38, -189.48, -2.61, 4.12], [-179.37, 3.51, 2.59, 6.69], [57.49, -23.93, -2.29, 5.26], [-248.53, -164.64, -1.16, 2.29], [251.69, -188.32, -0.39, 4.88], [-237.16, -50.95, 0.28, 6.73], [-128.8, 16.3, -2.03, 3.32], [-225.41, 5.11, 0.8, 6.86], [111.71, -96.74, -2.02, 12.42], [-107.87, -41.95, 0.62, 9.57], [-127.23, -72.76, 3.06, 12.94], [102.49, -159.75, -1.89, 4.67], [-175.67, 17.83, 1.93, 10.49], [-253.97, -26.08, 0.31, 4.1], [-248.82, -108.46, -0.43, 1.64], [-96.85, 22.91, 2.32, 4.79], [201.39, -185.89, -2.78, 10.09], [-205.99, 5.61, -1.77, 20.48], [239.84, -127.46, -0.84, 5.4], [32.53, -74.58, 0.48, 9.61], [100.97, -166.79, -1.83, 11.85], [-221.34, -11.93, 1.53, 7.75], [106.63, -68.66, 3.14, 5.21], [305.96, -173.4, 2.72, 12.15], [66.67, -30.21, -2.41, 1.74], [18.49, -73.86, 1.95, 6.26], [-149.3, -73.4, -1.02, 24.45], [206.37, -173.68, -2.96, 2.33], [-253.03, 17.51, -0.87, 2.57], [-241.51, -169.16, -0.95, 9.79], [69.29, -50.59, -2.22, 11.4], [-230.85, 4.35, 1.73, 4.24], [-242.11, -104.66, 0.02, 7.56], [-237.2, 15.31, -1.11, 2.46], [-12.84, 14.4, -1.43, 10.87], [-107.97, -10.72, 2.84, 12.02], [37.15, -7.49, -2.01, 3.5], [301.01, 34.95, -0.71, 4.65], [-130.05, -81.17, -2.71, 17.34], [90.6, -166.85, -2.26, 17.11], [18.86, 23.66, 2.73, 1.32], [297.56, 24, -0.73, 9.25], [-112.48, -42.74, 0.98, 5.72], [36.66, -22.95, -2.33, 17.36], [-233.67, -30.55, -2.44, 16.83], [112.83, -143.02, 0.85, 10.84], [-226.46, -56.48, 0.23, 15.13], [253.56, -177.62, 0.23, 6.58], [159.31, -126.81, -2.21, 3.31], [-237.71, -70.93, 0.09, 2.85], [318.77, -164.38, 1.87, 5.2], [89.73, -173.22, -2.15, 22.82], [-250.39, -25.13, 0.58, 7.56], [-115.6, 18.09, -2.9, 3.09], [247.84, -119, -0.32, 10.18], [255.12, -107.7, -0.04, 17.71], [205.17, -170.31, -2.94, 2.99], [254.14, -153.89, 0.57, 11.87], [79.22, -41.21, -1.64, 2.18], [-243.78, -126.15, 0.55, 2.83], [-254.78, 16.32, -1.11, 2.5], [-253.8, -29.22, 0.48, 2.47], [-143.17, 10.15, -1.81, 4.14], [-96.39, -61.28, -1.69, 16.91], [8.38, -76.98, 2.81, 12.14], [207.94, -181.49, 3.04, 2.97], [73.32, -52.39, -1.83, 11.26], [282.26, 3.69, -0.71, 8.42], [-41.34, 2.07, -0.07, 22.22], [-252.53, -36.69, 0.27, 1.5], [-232.71, -79.86, 0, 7.79], [244.62, -109.47, 0.04, 7.12], [319.87, -166, 1.74, 3.36], [-63.06, 23.37, 0.09, 4.06], [304.56, 36.81, -0.87, 5.7], [123.14, -83.83, -0.17, 1.65], [-178.61, 12.81, 2.51, 8.18], [296.84, 35.02, -0.7, 1.52], [246.73, -84.63, 0.18, 8.48], [97.88, -159.49, -2.13, 6.85], [-171.1, -37.85, 2.22, 15.88], [-158.61, -51.91, -0.25, 2.83], [248.02, -145.88, 0.08, 11.22], [-87.52, -10.13, 0.54, 9.49], [-80.96, -10.72, -2.98, 10.43], [-161.21, -5.36, -0.25, 8.3], [-228.68, -12.2, -0.26, 1.37], [42.34, -18.46, -2.45, 10.24], [-92.97, -33.25, 1.56, 6.92], [-240.47, -181.89, -1.14, 21.32], [-104.14, 3.53, -1.13, 14.15], [-166.78, -5.51, -0.57, 3.15], [314.14, 21.84, -0.71, 23.15], [-60.13, 13.14, 0.1, 1.88], [166.03, -130.49, -2.17, 4.57], [-230.57, -138.5, 0.21, 11.25], [132.39, -152.27, -0.03, 26.74], [237.94, -128.42, -1.17, 5.24], [108.97, -157.28, -0.51, 4.87], [37.77, -10.68, -1.71, 6.41], [-73.43, 6.38, 2.41, 8.82], [-255.67, -169.62, -1.02, 6.3], [-129.85, 14.48, -2.9, 4.18], [-154.13, -10.23, -0.41, 16.56], [196.1, -151.01, -2.62, 2.84], [-91.16, -40.28, 0.58, 1.76], [-124.18, -69.72, 2.88, 10.47], [-117.95, 11.13, -2.1, 4.13], [-127.8, -70.88, 2.97, 13.77], [119.3, -185.39, 1.05, 8.6], [-155.43, -56.35, -0.56, 7.56], [-63.01, -15.93, -1.08, 5.23], [-246.92, -28.21, 0.31, 9.18], [-93.19, 7.8, -1.66, 9.4], [112.43, -93.87, -2.05, 9.53], [112.8, -77.46, 2.63, 1.47], [-225.91, -137.85, 0.17, 15.94], [-218.59, -22.47, -0.91, 3.36], [-240.07, -96.31, -1.21, 7.82], [113.35, -189.36, 1.85, 3.44], [-155.7, 13.56, -2.8, 10.67], [-247.86, -182.87, -0.14, 17.82], [56.74, -50.81, -2.47, 21.34], [303.72, -166.71, 2.82, 16.48], [-205.29, -7.05, 0.69, 19.89], [95.72, -59.59, -3.1, 1.49], [266.82, -182.13, 0.13, 19.16], [30.43, -5.56, -2.36, 6.34], [-229.67, -19.74, -1.41, 7.01], [-106.47, 23.29, 0.25, 7.21], [-252.82, 2.78, -2.62, 3.97], [-63.16, -18.13, -1.24, 7.19], [36.06, -23.49, -2.33, 18.16], [124.42, -89.18, -1.78, 5.26], [-242.37, -11.6, -2.97, 10.23], [-95.23, 14.07, -2.03, 3.99], [-95.33, 18.08, -2.94, 1.5], [-241.35, -162.53, -0.78, 4.96], [-127.38, 16.63, 2.29, 2.61], [132.13, -110.86, -2.35, 14.99], [-136.64, -1.5, -1.52, 9.84], [259.73, -15.09, -0.49, 2.11], [-150.91, -25.48, 2.3, 7.86], [-142.16, 10.77, -1.57, 3.4], [273.58, -0.45, -0.86, 5.08], [-62.27, -2.31, 0.11, 4.6], [-105.86, -63.13, 0.87, 11.13], [241.99, -157.52, -0.06, 1.82], [-58.21, 1.92, -0.31, 5.57], [249.09, -79.82, 0.09, 11.44], [-220.86, -103.4, -0.62, 26.05], [-115.71, -55.78, -1.49, 6.13], [181.15, -147.73, -1.77, 11.25], [111.1, -177.03, 1.77, 15.97], [-175.01, 14.27, 2.02, 6.96], [311.29, -173.54, 2.87, 7.11], [-63.4, -11.81, -0.33, 2.09], [177.16, -136.88, -2.4, 2.87], [-252.68, -31.13, 0.27, 2.85], [-231.6, -109.27, -0.15, 18.44], [-71.7, -17.95, -1.99, 5.79], [-125.38, 22.57, 0.59, 5.78], [124.38, -88.98, -1.74, 5.16], [113.49, -154.69, -0.18, 8.36], [-44.79, -25.04, -0.58, 24.83], [-234.4, -111.03, -0.28, 16.09], [-77.95, 2.53, 2.85, 10.77], [-156.62, -51.23, -0.05, 4.71], [112.14, -91.25, -2.22, 7.45], [-221.19, -47.46, 0.27, 23.07], [110.26, -69.42, -3.01, 1.58], [107.3, -84.47, -2.8, 7.2], [243.19, -96.23, -0.25, 4.12], [-237.23, -45.53, 0.61, 9.18], [-234.7, 21.79, -1.03, 1.39], [-234.01, 0.32, 2.91, 3.69], [-109.39, -74.43, -0.2, 3.69], [298.08, 33.8, -0.7, 3.24], [-163.72, -39.77, 1.77, 10.95], [-235.23, -18.93, -2.11, 7.29], [330.12, -137.94, 1.96, 8.37], [-181.82, -9.31, -2.62, 9.99], [-117.3, -64.97, 2.07, 7.62], [-97.15, -10.92, 1.75, 3.48], [-145.83, -29.68, 1.72, 1.66], [120.42, -180.76, 1.15, 13.23], [105.19, -180.09, 2.2, 15.55], [-69.41, -19.27, -1.61, 6.61], [-169.62, 23.3, 1.46, 15.23], [235.67, -131.53, -1.11, 7.46], [18.22, -78.57, 2.45, 2.63], [282.69, 2.99, -0.71, 9.19], [-159.21, -43.94, 1.24, 6.94], [247.16, -60.14, -0.34, 7.79], [248.52, -43.11, -0.46, 3.72], [118.78, -92.95, -1.55, 6.95], [-140.73, -41.52, -1.02, 8.82], [249.21, -99.17, -0.36, 10.76], [-161.41, 14.7, 0.6, 11.84], [-63.2, 7.45, 1.35, 2.7], [25.88, 5.14, -2.48, 1.99], [-225.43, 5.94, 0.88, 7.47], [-255.9, 15.88, -1.33, 2.61], [120.59, -183.68, 1.02, 10.72], [135.05, -186.46, 1.19, 8.51], [86.25, -50.05, 2.69, 2.48], [287.6, 14.13, -0.7, 5.67], [267.3, -157.87, 0.21, 22.28], [-141.15, 10.03, -2.79, 3.96], [265.9, -4.32, -0.51, 2.29], [-94.64, -20.08, -1.3, 5.1], [-124.93, -1.55, -1.51, 12.24], [87.08, -63.02, -2.36, 4.09], [-109.61, 11.67, -1.46, 4.7], [4.26, -79.45, 3.04, 15.65], [-89.07, -11.48, 0.49, 7.48], [-231.36, -139.41, 0.17, 10.29], [16.02, -81.23, 3.14, 3.82], [26.45, -82.63, -0.27, 2.79], [87.26, -79.95, -1.86, 18.9], [-192.7, 4.11, 2.84, 19.25], [58.9, -23.77, -2.13, 4.26], [279.61, 8.92, -0.7, 2.98], [269.99, -30.2, -0.44, 18.39], [296.8, -175.77, 2.94, 20.21], [-54.93, -12.07, -0.1, 10.46], [249.65, -101.4, -0.09, 11.82], [180.11, -139.41, -1.7, 2.94], [240.68, -149.49, 0.26, 3.82], [-95.72, -0.18, 1.52, 14.18], [-93.33, -31.13, 1.6, 9.04], [-165.29, -56.02, -2.28, 4.7], [-160.93, 4.51, 0.44, 9.31], [-223.53, -17.32, 2.43, 3.58], [-249.92, -5.67, 0.97, 6.28], [106.81, -87.66, -2.61, 8.91], [-97.53, -49.13, -2.11, 5.59], [-226.8, -97, -0.53, 17.58], [292.63, 7.81, -0.71, 13.6], [235.16, -128.91, -1.26, 4.81], [18.38, -85.74, -2.25, 3.57], [94.78, -94.05, -2.64, 22.52], [251.86, -142.01, 0.31, 15.79], [72.92, -57.41, -3.06, 14.96], [-96.96, -32.82, 2.03, 8.27], [53.22, -40.22, -2.3, 17.7], [9.67, 17.09, -2.24, 4.29], [-225.24, -17.63, 2.71, 4.86], [-87.88, -57.66, -1.16, 14.53], [241.82, -116.34, -0.15, 3.69], [312.31, -159.59, 2.26, 12.62], [-94.23, -52.09, -1.57, 7.59], [-213.5, -14.87, 0.59, 8.63], [-84.43, -62.33, -1.11, 20.23], [-79.62, -13.54, -2.76, 10.04], [293.22, -6.15, -0.71, 23.12], [44.24, -11.5, -2.46, 3.88], [-240.07, 10.68, -0.76, 3.36], [-59.15, 19.08, 1.13, 6.72], [240.7, -129.81, -0.95, 7.77], [265.25, -21.73, -0.5, 10.16], [-120.47, -63.75, 2.28, 10.44], [-180.07, 2.67, 2.71, 6.92], [315.68, -170.69, 2.81, 3.88], [-102.53, -60.34, 0.82, 15.43], [-212.68, -7.2, 1, 14.8], [-221.06, -125.86, 0.46, 23.42], [266.29, -157.73, 0.23, 21.33], [-126.31, -52.43, -2.81, 10.02], [175.97, -134.1, -2.67, 2.23], [-137.37, 10.93, 1.86, 1.69], [135.7, -184, 1.21, 11.04], [102.26, -145.33, 1.82, 5.68], [-237.25, -156.23, -0.21, 5.72], [-103.15, -41.12, 2.94, 8.16], [50.17, 5.87, -2.59, 2.28], [-235.35, -85.64, -0.17, 5.6], [101.82, -82.39, -2.96, 12.06], [80.97, -46.92, -2.44, 5.28], [-2.42, 10.42, -2.32, 16.74], [-239.41, -134.41, 0.45, 3.18], [184.24, -143.97, -2.15, 6.55], [105.04, -158.09, -1.27, 2.89], [-132.3, -25.03, 0.47, 14.48], [-132.49, -53.94, -2.85, 16.37], [-153.32, -30.99, 2.84, 6.79], [-176.07, 9.13, 2.88, 4.23], [145.12, -130.93, -2.43, 14.86], [318.63, -146.08, 2.96, 12.8], [41.09, -99.37, -0.73, 24.41], [91.19, -74.48, -1.78, 12.63], [-134.45, -66.14, 2.86, 21.32], [53.88, -10.76, 0.75, 1.29], [-213.84, -12.25, 0.83, 10.08], [-91.78, -46.53, -0.98, 2.83], [-221.6, -7.91, 0.33, 9.05], [-148.01, -51.11, -0.01, 13.32], [-130.61, 6.84, -1.73, 6.1], [-237.44, -137.25, -0.11, 4.63], [-264.93, 10.81, -1.74, 6.45], [248.45, -167.43, -0.75, 5.75], [82.27, -42.61, -2.29, 1.97], [-57.75, -2.53, -0.71, 8.46], [-105.23, 9.58, -0.94, 8.37], [-218.61, 3.86, 0.37, 11.89], [-88.63, 18, -0.36, 3.37], [-225.32, 8.25, 1.03, 9.42], [154.15, -142.55, -2, 19.44], [-242.08, -91.5, -1.26, 2.62], [-112.89, 11.27, -0.86, 4.5], [-90.64, -44.98, -0.69, 2.56], [-111.35, -66.94, 1.24, 5.01], [-180.81, -28.27, -1.95, 24.54], [-246.17, -47.18, 0.71, 1.34], [317.35, -169.36, 2.85, 2.67], [47.73, -83.84, -0.09, 23.99], [-92.76, 12.37, -1.66, 4.81], [-131.06, 18.44, -2.36, 1.27], [-54.18, -8.07, 0.17, 11.43], [95.48, -128.52, 1.86, 23.73], [109.67, -135.22, 1.32, 16.44], [240.43, -123.95, -0.19, 4], [291.61, 25.67, -0.49, 3.64], [-142.97, -49.36, -1.39, 15.46], [55.85, -25.39, -2.21, 7.46], [-78.29, -17.57, -2.64, 10.21], [315.84, 32.83, -0.88, 15.86], [-228.18, -154.04, -0.13, 14.43], [-239.14, -73.29, 0, 1.36], [-92.31, -45.81, -0.99, 1.94], [-108.26, -11.34, 2.89, 12.14], [10.31, -78.8, 2.92, 9.78], [-215.57, -33.58, -1.22, 14.66], [190.51, -174.15, -2.6, 17.22], [149.86, -113.51, -2.6, 2.44], [-120.56, -0.62, -1.25, 12.32], [-151.1, -27.28, 2.43, 6.73], [254.1, -32.33, -0.3, 3.5], [-162.95, 8.48, 0.15, 8.15], [156.73, -143.02, -1.86, 18.98], [-160.95, -3, -0.09, 8.08], [-117.58, -51.82, -2.02, 2.4], [242.92, -54.18, -0.27, 2.15], [-171.86, -36.74, 2.22, 17.23], [6.82, 13.53, -2.24, 8.84], [273.39, -7.3, -0.77, 10.04], [240.31, -66.38, -0.14, 2.31], [247.5, -93.47, 0.01, 8], [-117.75, -83.34, -1.94, 10], [-255.56, -18.72, -0.21, 4.48], [35.89, -80.4, -0.08, 11.94], [195.4, -168.61, -2.77, 10.32], [19.84, 4.27, -2.29, 7.37], [-63.25, -16.46, -1.16, 5.6], [-144.47, -35.53, -1.03, 1.76], [-167.91, -54.47, -2.78, 5.97], [22.4, 0.67, -2.66, 7.48], [250.16, -158.67, 0.6, 6.04], [128.14, -148.25, 0.13, 22.66], [124.35, -95.66, -2.01, 10.25], [-73.65, -17.87, -2.26, 6.76], [299.84, -190.59, 2.57, 15.62], [61.12, -38.85, -2.77, 11.13], [251.31, -183.29, 0.37, 3.74], [-94.78, -58.29, -1.61, 13.79], [15.93, -72.72, 2.18, 8.5], [-232.23, -24.73, -1.86, 11.98], [93.05, -67.1, -1.74, 5.03], [-245.99, -125.63, 0.97, 1.68], [113.6, -95.2, -1.95, 10.24], [263.47, -44.7, -0.46, 17.8], [-99.22, -74.53, -0.06, 13.81], [36.65, -81.78, -0.07, 12.82], [-235.17, -5.72, -2.82, 4.7], [-125.54, -59.62, -2.31, 13.45], [248.72, -41.51, -0.46, 3.19], [-142.8, -45.41, -1.31, 11.64], [19.37, -85.15, -2.15, 2.51], [77.97, -73.68, -2.35, 18.06], [-176.19, 15.39, 2.08, 8.5], [114.18, -147.32, 0.42, 9.34], [-263.99, -181.86, -0.64, 2.15], [-245.11, -162.23, -0.87, 2.09], [-252.92, -22.96, 0.15, 5.65], [71.14, -38.1, -2.51, 2.16], [133.09, -94.76, -2.44, 3.77], [145.37, -112.63, -2.36, 5.26], [-153.98, 22.79, 2.85, 8.51], [258.44, -31.18, -0.23, 7.38], [-234.42, -98.6, -0.85, 12.77], [-126.42, -95.57, -2.09, 24.81], [-147.83, -39.64, -1.86, 5.72], [21.3, 7.37, -2.36, 4.13], [260.09, -51.94, -0.44, 18.01], [292.75, 6.79, -0.71, 14.36], [-215.89, -49.41, 0.4, 27.41], [-103.93, -21.19, -2.42, 9.89], [276.3, 5.18, -0.71, 2.91], [-169.67, -45.83, 2.55, 9.3], [-246.49, -113.38, -0.5, 5.99], [110.88, -79.15, 3.02, 2.79], [-229.12, -29.26, -2.3, 12.66], [-17.37, 19.26, -1.87, 6.2], [-106.53, 10.76, -0.99, 6.66], [-126.36, -83.47, -2.47, 15.42], [-245.58, -179.24, -1.25, 17.07], [-222.08, 17.72, -0.88, 6.8], [-159.29, -39.53, 1.37, 11.19], [41.5, -69.41, 0.5, 19.96], [-160.39, -69.66, -1.48, 17.23], [-61.19, 15.3, 1.21, 2.44], [16.41, -7.62, -2.46, 16.86], [35.1, -88.15, -0.48, 12.9], [121.37, -86.86, -0.94, 1.76], [-232.5, -137.17, 0.02, 9.52], [-123.02, 12.75, 0.92, 1.59], [109.39, -144.88, 1.04, 7.31], [-237.45, -33.67, 0.7, 15.99], [-100.77, -41.81, 2.97, 5.7], [-160.9, -1.84, -0.01, 8.1], [108.61, -79.7, 3.14, 5.06], [149.78, -142.82, -2.01, 21.72], [56.4, -34.16, -2.43, 11.17], [-235.33, -15.24, -2.46, 4.55], [-239.2, -176.37, -1.02, 17.08], [-209.56, 13.78, -2.14, 14.18], [123.65, -189.51, 2.4, 7.44], [323.61, -162.64, 2.76, 3.12], [-236.19, -174.09, -0.91, 16.92], [-224.9, -76.49, 0, 15.6], [286.34, 17.36, -0.62, 2.62], [-143, -67.18, -0.67, 23.98], [274.19, -1.37, -0.86, 6.17], [-246.53, -114.94, -0.02, 6.68], [-109.51, -55.43, -0.71, 8.81], [-237.46, -13.17, -2.91, 5.69], [-105.01, -66.53, 0.57, 9.5], [35.12, -102.74, -1.01, 23.11], [-233.54, -147.27, -0.12, 8.28], [-119.15, -85.29, -1.99, 12.34], [-120.97, -88.85, -2, 16.33], [-213.35, 22.76, -1.1, 7.59], [-82.94, 16.25, -1.71, 4.46], [88.37, -61.39, -2.36, 2.02], [-219.24, 4.52, 0.45, 11.57], [-114.86, -45.71, 1.17, 1.96], [195.68, -153.71, -2.49, 4.65], [268.27, -19.49, -0.51, 11.71], [-93.18, 5.41, -1.64, 11.79], [-239.99, -136.45, -0.01, 2.01], [-256.52, -178.09, -0.22, 8.98], [-83.39, -37.27, 0.49, 9.75], [-239.05, -157.71, -0.32, 4.45], [-239.49, -54.68, 0.25, 3.54], [301.87, 3.35, -0.71, 23.52], [-216.87, -58.46, 0.06, 24.35], [-238.82, -143.97, -0.12, 2.68], [-81.42, -45.41, -0.23, 11.05], [114.68, -168.6, -0.94, 16.89], [316.41, -186.07, -2.44, 2.8], [-237.23, -167.74, -0.79, 11.56], [121.12, -76.49, -2.38, 1.92], [257.75, -175.27, 0.35, 11.27], [-252.15, 9.85, 2.51, 2.31], [-140.73, -20.46, 1.17, 11.81], [-240.72, -94.54, -1.21, 5.93], [-110.84, -69.67, 0.75, 2.94], [-113.83, -81.11, -1.58, 7.11], [300.08, 36.42, -0.7, 3.03], [-62.04, 9.53, -1.56, 3.3], [200.46, -167.95, -2.61, 5.51], [21.24, -11.42, -2.14, 16.54], [19.51, -111.2, -1.64, 27.93], [6.02, 18.28, -2.16, 5.3], [33.31, -84.97, -0.31, 10.04], [-147.75, 22.22, 2.8, 2.42], [106.56, -161.55, -1.21, 6.66], [-91.39, 21.92, 1.7, 1.44], [-250.09, 3.4, -2.09, 1.48], [250.05, -77.8, 0.05, 12.55], [-61.51, -8.3, 0.32, 4.21], [-113.43, -48.79, -0.3, 2.01], [122.47, -88.54, -0.96, 3.76], [-220.32, -68.75, 0.11, 20.37], [-223.49, -77.5, 0, 17.01], [26.5, -83.88, -0.53, 3.31], [-80.19, 19.1, -0.89, 2.15], [-232.85, -64.27, 0.1, 8.4], [311.74, -176.3, 2.72, 5.69], [-173.03, 14.67, 1.8, 6.68], [134.72, -178.39, 1.39, 16.2], [-149.3, -39.32, -2.07, 6.01], [-79.27, -36.43, 0.4, 13.83], [-68.24, 16.32, -1.64, 4.19], [158.06, -127.1, -1.92, 4.15], [266.9, -1.52, -0.78, 1.36], [107.89, -75.77, -3.07, 6.63], [-227.01, -136.35, 0.02, 14.99], [120.38, -89.22, -1.3, 3.5], [-111.81, -47.54, 0.13, 3.56], [-7.04, -88.96, -2.89, 27.88], [-178.36, 8.85, 3.01, 6.41], [-223.54, -109.78, -0.13, 26.5], [97.89, -64.07, -0.96, 2.49], [-241.27, -103.63, 0.08, 8.45], [281.25, -0.42, -0.72, 10.28], [107.71, -144.21, 1.29, 7.26], [-226.44, -11.72, 0.01, 3.56], [166.69, -129.05, -2.11, 3.08], [-153.56, 19.91, 3.11, 7.57], [-201.43, 13.5, -1.55, 12.17], [131.61, -133.89, -2.66, 27.8], [-147.13, 12.88, -2.36, 3.59], [-245.83, -4.6, -0.47, 9.74], [244.89, -80.22, 0.09, 7.22], [-250.43, 22.19, -1.02, 1.31], [114.71, -149.66, 0.16, 9.16], [-98.18, -28.35, 2.61, 12.84], [251.63, -74.31, -0.03, 14.29], [-244.79, -24.25, 0.48, 12.74], [320.04, -160.56, 2.8, 7.16], [-231.02, -114.72, 0.5, 19.93], [247.77, -89.31, 0.08, 8.94], [310.63, -185.39, -2.71, 7.07], [112.18, -81.99, -2.9, 1.83], [-158.14, 19.18, -3.1, 12.15], [-229.83, -149.34, -0.13, 12.21], [-130.2, 4.97, -1.59, 7.21], [-158.62, -22.34, 2.51, 15.69], [-228.59, -155.23, -0.13, 14.17], [115.58, -182.64, 1.45, 10.1], [-127.62, -95.68, -2.13, 25.51], [-234.84, -9.41, 2.72, 2.96], [-90.24, -42.42, -0.11, 1.85], [-232.61, -110.93, -0.25, 17.78], [307.03, 44.11, -0.89, 1.6], [-250.69, -115.58, 0.38, 2.87], [308.48, -166.45, 2.83, 12], [147.41, -108.03, -2.83, 1.51], [328.81, 45.85, -1.02, 13.61], [-173.64, -46.63, 2.75, 12.4], [-101.39, -70.11, 0.13, 11.72], [50.57, -80.26, -0.03, 26.58], [-233.33, -82.56, -0.04, 7.17], [119.4, -90.55, -1.44, 4.59], [243.73, -93.17, 0.07, 4.23], [-221.39, 0.08, 0.07, 8.3], [-85.17, 20, -2.73, 2.76], [204.97, -183.19, -3, 5.93], [-235.76, -133.68, 0.39, 6.79], [113.58, -89.89, -2.17, 5.5], [-140.09, -29.69, 0.46, 5.42], [182.8, -140.33, -1.79, 3.87], [-122.12, -86.98, -2.12, 15.22], [133.66, -187.12, 1.32, 7.44], [-243.51, -115.91, 0.26, 9.08], [-148.41, 20.39, 2.96, 2.51], [251.93, -91.46, 0.15, 12.57], [208.47, -181.64, 3.05, 2.42], [113.68, -185.04, 1.66, 7.66], [-245.5, 18, -3.13, 1.27], [-110.5, -51.18, -0.52, 5.7], [179.02, -144.04, -1.76, 7.69], [-69.96, -16.28, -1.75, 3.67], [29.3, 0.36, -1.93, 2.31], [24.95, 6.57, -2.9, 2.39], [-236.64, -154.18, -0.14, 6.05], [-255.69, 4.23, -2.91, 6.23], [-230.91, -71.08, 0.05, 9.6], [-86.27, -5.03, 0.81, 13.7], [-128.42, 8.96, -2.49, 3.06], [94.6, -58.85, -2.76, 2.01], [-236.95, -68.71, 0.12, 3.88], [248.75, -181.02, -0.69, 2.32], [-260.42, -189.92, -0.83, 10.27], [27.55, -94.12, -1.16, 11.92], [243.06, -71.78, -0.11, 5.56], [-241.12, -161.41, -0.67, 4.35], [-229.07, -88.35, -0.22, 12.26], [263.8, -25.7, -0.5, 10.8], [-189.65, -3.54, -3.05, 15.38], [206.49, -189.72, -2.59, 7.56], [122.89, -133.67, 0.79, 24.55], [-58.68, -37.96, -1.19, 27.2], [30.16, -107.24, -1.26, 25.15], [72.44, -46.54, -2.21, 6.27], [-124.77, -54.14, -2.59, 9.37], [-103.66, -42.74, 3.11, 8.49], [-177.79, 11.52, 2.6, 6.78], [172.01, -143.01, -2.47, 10.67], [-173.08, -44.24, 2.57, 13.02], [255.8, -186.62, -0.24, 8.2], [244.73, -171.44, -0.25, 2.48], [-109.89, -54.94, -0.7, 8.2], [-108.25, -87.38, -1.22, 14.25], [-238.69, -152.4, -0.14, 3.81], [-202.35, -13.42, 0.33, 19.36], [-248.77, 10.2, 1.7, 1.65], [-124.08, 4.87, -1.31, 6.01], [-226.51, -153.95, -0.13, 16.07], [-149.36, -35.85, -2.51, 3.4], [-99.11, -23.82, -1.91, 9.2], [-216.27, -140.24, 0.1, 25.18], [-241.96, -118.46, 0.76, 9.86], [-89.86, 2.86, -1.4, 14.52], [261.65, -14.98, -0.51, 3.72], [301.51, 34.23, -0.72, 5.51], [-101.72, -14.01, 3.06, 5.23], [-165.53, -45.42, 2.24, 6.48], [-61.28, 18.69, 0.88, 5.74], [-218.81, -145.54, -0.11, 22.66], [-104.66, 7, -1.04, 10.84], [246.92, -139.88, 0.6, 12.25], [240.51, -58.63, -0.45, 1.32], [-242.98, -111.42, -0.45, 8.18], [3.02, -81.83, -3.12, 16.81], [-127.97, -7.35, -1.33, 18.09], [-95.89, -34.41, 1.99, 6.37], [243.2, -155.6, 0.24, 3.28], [25.34, 5.56, -2.72, 2.2], [-97.58, -38.92, 2.42, 3.66], [-175.43, -17.24, -1.88, 12.32], [10.53, 2.9, -2.33, 13.96], [118.1, -186.46, 1.12, 7.09], [-257.73, -20.52, 0.69, 1.95], [153.21, -130.53, -2.2, 9.3], [-217.57, 22.39, -1.63, 7.15], [-234.71, 18.34, -0.27, 2.97], [-258.21, -175.49, -0.77, 6.21], [104.59, -69.43, -3.1, 7.25], [192.12, -166.56, -3.01, 13], [16.77, -80.32, 2.92, 3.14], [97.74, -143.11, 2.05, 9.26], [-13.54, 9.35, -1.52, 15.84], [26.01, -9.65, -2.36, 12.35], [252.35, -157.22, 0.58, 8.64], [174.34, -134.25, -2.65, 3.76], [310.63, -157.17, 2.24, 15.56], [-263.59, 2.85, 0.95, 3.6], [27.5, -82.05, -0.13, 3.69], [-251.22, 2.48, -2.28, 2.89], [-133.56, 10.53, 0.34, 3.49], [300.49, 31.74, -0.71, 6.38], [-171.43, -7.83, -1.57, 2.33], [28.09, -15.05, -2.22, 14.95], [-163.32, -53.79, -2.24, 1.73], [-69.2, 7.11, 2.71, 5.75], [313, -164.09, 2.5, 8.98], [-157.29, -29.21, 2.8, 11.12], [255.22, -153.89, 0.53, 12.8], [188.71, -169.48, -2.86, 16.94], [230.48, -133.3, 0.17, 2.82], [11.53, 13.46, -2.05, 6.36], [241.4, -140, 0.6, 7.97], [-65.59, -1.19, -0.25, 2.06], [-172.81, 5.61, -3.06, 1.32], [-94.18, -19.55, -1.2, 4.75], [105.41, -146.64, 1.4, 4.52], [-119.4, -61.41, 2.89, 11.75], [126.54, -163.32, -0.41, 23.32], [-119.58, 9.2, -0.45, 4.91], [-235.13, -4.84, -2.7, 4.22], [-131.83, 7.32, -0.29, 5.27], [148.08, -126.08, -2.6, 9.6], [13.72, -89.21, -2.37, 9.3], [-128.56, 5.76, -2.06, 5.69], [-57.82, 22.42, -0.95, 6.87], [-235.46, -59.61, 0.07, 5.72], [198.72, -159.99, -2.77, 5.09], [-102.58, -79.83, -0.51, 12.09], [92.32, -153.37, -3.1, 8.86], [136.9, -113.26, -2.56, 12.89], [272.91, -34.14, -0.22, 22.14], [329.35, -143.24, 2.28, 4.07], [-93.56, -83.98, -0.48, 22.01], [-223.59, -79.79, 0, 16.91], [42.05, -26.55, -2.15, 16.24], [21.29, 1.38, -2.44, 7.92], [-173.3, -17.49, -1.71, 12.1], [-179.97, -17.01, -2.17, 14.14], [-150.84, -33.6, -3.08, 4.01], [74.75, -75.58, -2.36, 21.68], [13.11, -80.11, 3.01, 6.79], [275.51, -9.93, -0.67, 13.4], [24.57, -92.58, -1.33, 9.52], [16.28, -83.49, -2.79, 3.95], [16.4, -91.02, -2.07, 9.08], [-237.39, -152.77, -0.14, 5.13], [239.58, -72.69, -0.08, 2.24], [-155.92, -56.36, -0.6, 7.16], [162.26, -136.59, -2.07, 11.55], [-215.53, -20.22, -0.08, 5.15], [-64.64, -28.71, -1.33, 16.54], [-118.21, -53.08, -2.03, 3.82], [81.11, -52.18, 3.04, 6.76], [240.03, -80.4, 0.1, 2.36], [-166.92, -60.35, -2.11, 9.18], [-232.44, -149.14, -0.13, 9.6], [-121.82, -61.85, 2.86, 12.77], [-236.66, -47.19, 0.53, 8.78], [-85.76, 23.29, 2.85, 3.24], [103.86, -102.64, -2.21, 21.53], [-167.46, -1.15, 0.07, 1.54], [-93.05, -31.71, 1.57, 8.45], [274.2, -18.65, -0.5, 16.49], [203.99, -172.2, -2.97, 4.51], [-229.25, -154.57, -0.12, 13.44], [-70.88, -38.03, 0.18, 21.46], [-203.24, -0.08, -1.14, 25.79], [128.98, -92.78, -1.99, 5.84], [30.88, -81.93, -0.06, 7.05], [30.89, -81.43, -0.06, 7.05], [-238.89, -105.72, -0.06, 10.79], [-110.65, -93.14, -1.44, 19.31], [-12.55, 19.56, -1.29, 5.88], [4.21, 23.44, 2.98, 4.85], [17.49, -71.18, 1.94, 9.12], [197.85, -155.34, -2.83, 3.47], [-253.16, 16.29, -0.92, 3.46], [263.82, -14.65, -0.5, 5.5], [178.29, -154.16, -1.69, 17.8], [257.5, -40.72, -0.46, 10.68], [254.7, -114.82, 0.03, 16.54], [-128.23, -27.51, 0.3, 17.23], [-145.27, -9.26, -1.99, 19.23], [251.78, -106.38, -0.16, 14.2], [-63.23, -7.47, 0.76, 3.17], [33.52, -74.27, 0.46, 10.63], [-238.08, 3.34, 2.44, 8.44], [-151.29, -14.7, 1.9, 17.55], [249.5, -128.84, -0.41, 14.18], [209.38, -180.42, 3, 1.72], [-256.52, -171.29, -0.25, 5.93], [-173, -36.63, 2.26, 18.02], [-158.06, 13.84, -2.81, 12.83], [6.4, -70.37, 2.52, 16.99], [-217.41, -3.38, -0.2, 12.52], [-238.65, -65.14, 0.09, 2.54], [9.77, 5.3, -2.45, 12.85], [-246.73, -177.53, -1.27, 15.08], [-96.31, -37.81, 2.22, 3.78], [171.8, -151.22, -2.1, 17.1], [-121.61, -4.25, -1.31, 15.46], [27.4, -70.65, 1.19, 9.02], [11.04, -93.63, -2.31, 14.34], [-45.63, -6.07, -0.07, 20.2], [-234.12, -53.98, 0.25, 8.91], [151.08, -115.74, -2.63, 2.43], [97.06, -65.94, -1.34, 3.88], [-13.17, 21.99, -1.29, 3.38], [-104.61, 23.87, -0.13, 9.15], [77.22, -49.27, -1.44, 7.84], [70.96, -39.48, -2.34, 3.2], [-172.24, -40.41, 2.37, 14.73], [-129.57, 20.45, 1.12, 1.27], [66.37, -32.86, -2.4, 3.65], [140.32, -186.22, 0.76, 11.75], [102.64, -167.49, -1.68, 12.24], [-209.68, -8.27, 0.8, 15.83], [-197.93, 21.87, -0.89, 5.12], [-261.55, -181.6, -0.3, 4.15], [-129.59, -14.77, 0.71, 22.85], [-91.59, 22.74, 1.74, 2.28], [-159.74, -47.64, 1.03, 3.36], [82.39, -56.76, -3.03, 5.48], [-146.99, -66.4, -0.76, 20.45], [-250.98, 11.5, 1.84, 2.95], [-238.38, -14.41, -2.84, 6.87], [-110.19, -47.17, 0.16, 5.21], [-127.06, 20.68, 0.4, 3.39], [-151.72, 18.9, -3.06, 5.77], [-138.33, 23.97, 0.53, 1.37], [-171.72, 17.73, 1.6, 9.57], [37.46, -33.02, -2.17, 24.17], [157.67, -130.37, -2.17, 7.14], [105.11, -162.17, -1.43, 6.9], [-147.88, -17.1, 1.72, 14.4], [-108.55, -101.58, -1.41, 27.97], [251.31, -183.25, 0.38, 3.76], [239.11, -122.35, -0, 2.61], [16.51, -79.71, 2.8, 3.57], [238.92, -125.68, -0.75, 3.49], [-224.63, -89.64, -0.23, 16.88], [-99.68, -41.32, 2.93, 4.76], [-118.81, -40.62, 2, 7.57], [90.93, -190.12, 2.97, 23.07], [40.25, -76.35, 0.16, 16.47], [188.41, -150.29, -2.58, 8.19], [76.12, -64.03, -2.69, 13.69], [-95.51, -67.4, 0.24, 18], [110.84, -169.61, -1.13, 15.76], [197.87, -184.77, -2.96, 13.19], [22.32, -74.44, 1.89, 4.86], [-167.41, 10.46, 0.58, 4.5], [28.23, -5.4, -2.36, 7.8], [24.46, -56.56, 1.55, 22.44], [241.2, -140.48, 0.65, 7.57], [79.36, -152.6, 3.13, 21.8], [-221.31, -104.01, -0.65, 26.06], [-233.65, -132.63, 0.41, 9.14], [-91.8, -56.08, -1.37, 11.82], [-128.88, 23.65, 1.29, 4.5], [258.01, -25.74, -0.49, 5.74], [248.51, -62.04, -0.3, 9.72], [274.52, -21.74, -0.5, 18.25], [239.23, -131.94, -1.18, 8.98], [-115.2, -53.21, -1.31, 3.67], [328.24, -151.67, 3.02, 2.57], [291.54, 11.08, -0.71, 10.65], [-151.28, -70.89, -1.04, 21.28], [-96.72, -50.55, -1.94, 6.5], [-141.79, 12.13, -1.45, 2.08], [307.34, -183.54, -2.9, 9.66], [-232.52, -126.85, 0.6, 12.92], [255.68, -117.23, -0.08, 17.57], [-261.86, -184.66, -0.7, 5.55], [115.86, -73.34, -1.15, 1.75], [-168.33, -49.85, 2.91, 6.34], [-215.44, 20.58, -1.42, 9.03], [-217.06, 3.91, 0.34, 13.35], [-248.58, -164.8, -1.17, 2.42], [-264, -179.88, -0.05, 1.5], [89.61, -188.48, 2.92, 24.68], [109.47, -81.38, -2.96, 4.37], [136.76, -111.38, -2.36, 11.63], [-192.4, -6.57, -2.9, 18.59], [130.39, -190.04, 1.59, 4.3], [-139.8, 13.25, -1.38, 1.36], [129.85, -91.78, -2.09, 4.67], [112.35, -82.36, -2.87, 1.74], [-92.31, -37.48, 1.33, 2.77], [-152.06, -18.76, 2.04, 14.11], [252.38, -167.35, -0.61, 8.41], [312.84, -185.47, -2.57, 5.16], [146.84, -171.17, 1, 27.6], [116.59, -145.65, 0.47, 12.24], [156.96, -132.7, -2.15, 9.43], [-241.64, -126.01, 0.35, 4.81], [150.69, -174.4, 0.81, 27.44], [22.8, -67.89, 1.68, 11.18], [78.37, -57.31, -3.02, 9.53], [-101.98, -50.44, -2.45, 9.53], [-228.08, -53.2, 0.46, 14.75], [-237.01, -19.06, -2.28, 8.44], [-23.22, 17.79, -2.09, 10.6], [77.01, -47.89, -1.44, 6.44], [-210.21, -37.19, -1.03, 20.26], [-153.35, 9.62, -2.48, 10.37], [252.7, -117.51, -0.11, 14.63], [103.47, -65.24, -1.17, 5.5], [160.16, -134.36, -1.78, 9.73], [-120.51, -40.26, 2.16, 8.71], [-102.6, -96.77, -1.14, 25.1], [-218.45, -15.96, 1.04, 4.32], [184.5, -144.71, -2.06, 7.04], [273.49, -10.53, -0.51, 11.93], [255.1, -159.38, 0.31, 10.1], [85.13, -50.9, 2.81, 3.13], [64.98, -20.15, 2.79, 1.69], [116.73, -99.33, -1.69, 13.43], [100.62, -67.92, -1.05, 7.21], [-117.11, 3.23, -0.84, 10.62], [-162.48, -15.61, -0.91, 13.27], [327.64, 46.19, -0.95, 12.7], [105.68, -62.99, -1.38, 4.76], [41.18, -9.64, -2.2, 4.92], [-139.27, 8.93, 2.91, 1.82], [-241.62, -37.65, 0.67, 10.26], [328.93, -152.78, 2.88, 1.71], [305.9, -165.79, 2.84, 14.65], [-239.54, -69.4, 0.09, 1.27], [-95.71, 20.11, 2.63, 2.1], [-258.64, -183.94, -0.48, 7.75], [-33.38, 23.13, -2.16, 8.63], [-124.77, 4.79, -1.42, 5.95], [-176.23, -26.2, -1.79, 21.2], [78.96, -161.41, -2.78, 23.75], [-238.21, -174.16, -0.96, 15.78], [-60.45, -22.83, -1.16, 12.56], [-90.4, -42.57, -0.15, 1.75], [-244.26, -36.39, 0.76, 9.27], [-125.04, -8.99, -1.54, 19.67], [-169.51, -39.61, 2.2, 13.52], [-72.1, -2.62, 3.13, 4.44], [-233.78, -1.48, 2.65, 2.8], [-61.07, -3.71, 0.01, 5.6], [-78.01, -16.91, -2.69, 9.66], [189.64, -167.63, -2.96, 15.61], [-178.59, 20.99, 2.04, 14.57], [316.75, 25.47, -0.89, 22.15], [-165.44, -0.87, 0.06, 3.56], [-219.42, -62.29, -0.04, 21.87], [-85.42, -46.81, -0.53, 7.83], [105.8, -129.66, 1.47, 21.28], [269.78, -190.56, 0.17, 21.77], [-168.93, -49.98, 2.93, 6.9], [196.61, -173.78, -2.73, 12.02], [83.86, -143.08, 2.68, 19.85], [44.82, -11.26, -2.44, 3.27], [69.09, -36.22, -2.67, 2.78], [-241.34, -52.85, 0.27, 2.21], [-93.8, 10.46, -1.78, 6.87], [30.66, -79.93, -0.08, 6.68], [191.92, -145.07, -2.49, 2.33], [-38.13, 5.16, -0.32, 25.07], [-101.05, -25.71, -2.02, 11.69], [-145.5, 1.42, -2.43, 10.57], [229.02, -132.94, 0.17, 1.41], [270.84, -8.13, -0.51, 8.49], [92.66, -93.67, -2.69, 24.23], [106.75, -161.16, -1.16, 6.37], [-199.98, -22.31, -0.12, 20.84], [-98.37, -17.42, -2.31, 3.27], [4.19, 23.47, 2.98, 4.88], [-171.25, -70.67, -2.03, 20.31], [259.85, -41.65, -0.46, 13.2], [66.46, -32.24, -2.37, 3.14], [-233.84, 16.44, -0.4, 4.39], [18.46, -99.28, -1.75, 16.2], [-263.59, 4.68, 0.95, 5.1], [-163.86, -51.42, 2.95, 1.69], [304.69, 20.35, -0.71, 17.02], [121.35, -151.84, -0.03, 15.68], [-185.72, -15.79, -2.4, 17], [22.79, -2.8, -2.43, 8.87], [243.94, -183.18, 1.88, 2.29], [-207.89, 8.33, -1.91, 18.37], [-175.64, -3.16, -2.68, 1.61], [-237.64, -40.2, 0.7, 12.34], [303.74, -171.44, 2.81, 14.94], [-67.22, 7.89, 2.38, 4.56], [-160.04, -53.3, -0.53, 2.04], [-96.6, -47.39, -2.14, 3.62], [272.94, -27.04, -0.49, 19.43], [109.09, -70.98, -2.76, 3.13], [28.03, -83.91, -0.4, 4.7], [323.59, -147.98, 3, 7.61], [267.15, -6.75, -0.5, 4.57], [-80.45, 19.58, -0.86, 1.63], [267.09, -160.73, 0.08, 21.66], [16.9, -81.91, -3.01, 2.97], [-148.2, 18.81, -3.06, 2.36], [-219.8, -21.94, -1.2, 2.28], [-262.03, -18.11, 0.35, 1.33], [112.07, -81.12, -2.96, 1.79], [265.95, -184.37, 0.02, 18.12], [-248.03, -9.13, 0.3, 5.73], [-97.89, -55.24, -1.89, 11.31], [-239.86, -177.65, -1.05, 17.87], [-248.55, -111.62, -0.5, 3.37], [-125.77, 8.91, -1.62, 1.76], [-86.07, -33.07, 0.8, 9.92], [-132.13, 15.77, -1.99, 4.07], [135.4, -180.1, 1.33, 14.68], [273.76, -176.47, 0.1, 26.73], [268.46, -47.57, -0.46, 23.54], [-264.91, -183.49, -0.79, 2.53], [244.33, -115.53, -0, 6.16], [-249.83, -165.64, -1.26, 2.83], [-78.42, 18.68, -1.29, 3.5], [-245.38, -91.31, -1.39, 1.83], [-66.46, -31.66, -1.46, 19.12], [120.41, -95.01, -1.4, 9.14], [-159.63, -12.84, -0.69, 13.28], [246.03, -71.26, -0.09, 8.46], [-243.76, -163.84, -0.87, 4.19], [31.38, -13.45, -2.24, 11.67], [-246.64, -183.7, -0.18, 19.15], [-236.55, -3.07, -3.12, 5.22], [309.89, -156.8, 2.27, 16.31], [258.18, -16.29, -0.5, 1.34], [-170.74, 19.98, 1.52, 11.82], [240.71, -66.45, -0.14, 2.71], [248.46, -161.6, 0.28, 3.09], [27.83, -84.55, -0.52, 4.8], [232.09, -135.37, 0.42, 3.95], [-208.79, 0.2, 0.03, 20.89], [-231.84, -120.01, 0.49, 16.25], [-257.87, -175.18, -0.7, 6.25], [104.98, -171.67, -1.52, 16.35], [-100.59, -82.03, -0.57, 14.92], [114.9, -183.18, 1.51, 9.51], [47.16, -12.37, -1.83, 2.78], [-114.68, -50.12, -0.51, 1.55], [-160.75, 4.35, 0.42, 9.41], [-136.26, -5.5, -1.52, 13.86], [79.22, -44.45, -0.95, 4.25], [244.29, -114.98, 0.06, 6.13], [25.37, -94.63, -1.31, 11.7], [42.63, 13.19, -1.62, 2.5], [-164.83, -0.68, 0.08, 4.17], [277.64, 6.23, -0.69, 3.24], [131.1, -94.34, -2.59, 5.1], [-92.68, -13.93, 0.33, 3.17], [-225.4, -23.35, -2.46, 5.87], [109.23, -70.7, -2.79, 2.9], [25.05, -85.83, -0.88, 3.46], [-129.53, -67.48, 2.85, 16.22], [-83.33, -43.05, -0.12, 8.76], [-88.46, 17.79, -0.33, 3.56], [233.74, -139.53, 0.78, 1.8], [-67.24, -32.42, -1.5, 19.8], [-222.77, 2.27, 0.38, 7.44], [-178.99, 8.04, 3.11, 6.99], [27.18, -107.98, -1.38, 25.12], [264.34, -14.34, -0.51, 5.78], [-263.03, 13.22, -1.57, 3.95], [-214.73, -9.67, 1.04, 11.62], [-239.53, -35.79, 0.68, 13.05], [169.91, -148.35, -2.3, 15.89], [-228.9, -79.59, 0, 11.6], [95.3, -64.18, -1.57, 2.01], [247.04, -97.61, -0.28, 8.19], [42.67, -19.26, -2.5, 10.42], [311.28, -147.18, 2.97, 19.92], [-164.31, -8.57, -0.67, 6.96], [-240.64, -176.56, -1.05, 16.54], [110.3, -80.14, -3.08, 3.37], [-89.66, -0.97, 1.1, 15.02], [-182.96, -25.85, -2.06, 23.26], [249.87, -109.18, 0.04, 12.38], [-142.5, -22.11, 1.27, 9.65], [-102.78, -48.39, -2.66, 9.07], [266.8, -5.18, -0.51, 3.5], [21.9, -12.55, -2.13, 17.17], [125.87, -101.9, -2.67, 13.04], [-141.8, -46.03, -1.26, 12.53], [126.91, -96.21, -2.27, 9.63], [-154.44, -74.67, -1.24, 23.42], [-123.14, -83.22, -2.34, 12.87], [109.94, -99.24, -2.04, 15.45], [106.53, -69.2, -3.11, 5.3], [-122.23, -3.3, -1.33, 14.38], [-201.07, 21.53, -1.43, 4.18], [92.68, -72.13, -1.7, 10.06], [83.58, -56.02, -3.1, 4.25], [248.77, -167.22, -0.88, 5.74], [109.26, -64.06, -2.49, 3.27], [-190.31, -9.02, -2.74, 17.39], [92.12, -63.69, -1.85, 1.94], [73.4, -43.8, -2.41, 3.59], [239.43, -145, 0.61, 3.18], [101.22, -188.87, 2.75, 13.47], [300.21, 15.54, -0.47, 15.37], [-97.72, -4.96, 1.7, 9.46], [-175.85, 2.47, 2.36, 3.29], [-234.68, -143.14, -0.04, 6.66], [19.71, -6.44, -2.38, 13.59], [-132.43, 15.93, -1.87, 4.09], [-260.34, 0.01, 0.51, 3.8], [-182.01, -11.84, -2.44, 11.6], [-231.61, 18.39, -2.11, 4.56], [206.05, -168.37, -2.84, 1.7], [-68.49, 13.52, 3.05, 5.34], [-21.58, 20.22, -2.11, 7.78], [-235.58, -88.13, -0.32, 5.92], [-26.08, 7.01, -2.1, 21.02], [27.52, -81.82, -0.09, 3.69], [-96.4, -32.81, 1.98, 8.03], [-167.22, -59.46, -2.2, 8.6], [266.45, -11.86, -0.51, 6.44], [40.71, -12.16, -2.39, 7.04], [-61.55, -5.51, 0.06, 5.38], [255.47, -35, -0.6, 5.85], [205.59, -176.15, -2.4, 4.17], [178.97, -150.72, -1.68, 14.31], [-165.49, -28.1, 2.89, 19.29], [-234.18, -86.46, -0.19, 6.89], [-225.48, -124.41, 0.54, 20.18], [-199.85, 22.02, -1.2, 4.04], [-184.79, -20, -2.26, 19.46], [196.88, -164.26, -3.07, 8.14], [-249.42, -42.3, 1.03, 1.49], [197.75, -151.46, -2.56, 1.68], [-240.04, -153.33, -0.13, 2.63], [-231.62, -25.6, -2.52, 12.32], [257.2, -164.88, -0.2, 11.94], [-109.39, 23.8, 0.44, 4.63], [-8.68, 22.84, -0.71, 5.07], [92.41, -55.73, -1.93, 1.73], [11.53, -76.5, 2.68, 9.44], [22.93, 9.44, -2.36, 1.58], [-141.8, -48.24, -1.29, 14.64], [200.89, -164.41, 3.11, 4.13], [40.73, -40.05, -2.64, 27.49], [-105.27, 20.78, 0.74, 6.61], [255.44, -58.95, -0.27, 15.47], [198.98, -161.08, -2.78, 5.22], [-195.51, 10.29, -1.22, 16.54], [-227.99, -132.26, 0.28, 14.59], [264.25, -97.48, -0.15, 25.02], [268.88, -4.13, -0.78, 4.6], [244.51, -150.01, 0.59, 6.84], [241.07, -102.28, 0, 3.24], [-152.54, 11.39, -2.58, 8.7], [102.61, -143.3, 1.71, 7.61], [-101.43, -68.65, 0.25, 11.96], [28.4, -13.2, -2.29, 13.32], [22.75, -95.39, -1.53, 12.06], [273.34, 1.4, -0.85, 3.5], [-241.26, -91.06, -0.95, 2.6], [239.8, -115.68, -0.07, 1.63], [90.36, -75.81, -1.81, 14.12], [-182.25, -69.5, -2.43, 26.3], [-247.19, -98.31, 0.08, 2.98], [261.02, -30.23, -0.18, 9.71], [44.3, -27.58, -2.22, 15.88], [-162.6, -8.61, -0.62, 8.35], [42.67, 11.95, 1.23, 1.73], [-238.89, -145.12, -0.11, 2.73], [-241.53, -36.12, 0.76, 11.33], [-130.76, 3.59, -0.83, 7.83], [-54.04, -12.18, -0.1, 11.36], [-261, -1.75, 0.38, 2.5], [-236.96, -152.84, -0.14, 5.56], [-159.84, -54.97, -0.87, 3.28], [-259.93, -166.36, -0.35, 1.94], [-247.85, -34.72, 0.27, 6.52], [-110.01, -65.72, 1.11, 6.66], [-147.1, -21.44, 1.71, 10], [108.34, -111.34, -1.91, 27.2], [137.48, -99.86, -2.08, 2.81], [41.18, -16.82, -2.32, 9.77], [246.46, -157.27, 0.93, 3.83], [38.86, -24.12, -2.4, 16.47], [301.26, 39.55, -0.87, 1.45], [-97.12, -16.92, -2.11, 2.08], [257.45, -146.59, 0.8, 19.12], [84.66, -73.28, -2.1, 13.71], [-243.67, -1.3, -0.86, 7.89], [254.29, -185.15, -0.07, 6.47], [289.27, 4.12, -0.71, 13.44], [-135.36, 11.6, 1.01, 2.71], [-91.66, -46.51, -0.95, 2.88], [-72.11, -6.66, 2.67, 2.28], [165.65, -132, -2.31, 5.91], [-161.47, -7.68, -0.47, 8.82], [-225.9, -13.12, -0.3, 4.3], [-249.21, -92.5, -0.14, 1.29], [85.02, -51.48, 2.88, 3.06], [244.78, -47.99, -0.26, 2.34], [-72.24, -27.78, -1.76, 15.39], [-76.73, -5.33, 2.68, 7], [314.57, -164.23, 2.39, 7.69], [326.98, -149.47, 3, 4.05], [118.21, -75.05, 1.23, 1.83], [244.79, -168.47, 0.23, 2.35], [46.63, -11.74, -2.08, 2.4], [-180.23, 15.94, 2.37, 11.43], [-141.63, 11.21, -1.42, 3.01], [-48.48, -17.96, -0.39, 18.24], [207.31, -175.61, -2.1, 2.65], [108.35, -65.65, 2.82, 4.17], [-241.98, -46.85, 0.73, 4.6], [286.05, -7.73, -0.79, 18.82], [-132.79, -26.98, 0.44, 13.17], [-70.27, -6.22, 1.83, 1.31], [-246.2, -168.92, -1.12, 7.14], [-122.35, -53.65, -2.52, 7.08], [-80.88, -51.18, -0.64, 14.04], [-227.22, -50.17, 0.27, 16.52], [-15.26, 22.88, -1.63, 2.28], [159.33, -135.57, -1.83, 11.11], [-239.36, -59.02, 0.47, 2.05], [310.05, -170.51, 2.8, 9.22], [-248.51, -110.87, -0.51, 3.02], [162.8, -126.55, -1.64, 1.59], [119.27, -151.63, -0.02, 13.6], [26.75, 8.03, 2.46, 1.41], [314.35, 41.96, -0.9, 7.85], [251.92, -180.54, -0.2, 4.9], [-40.75, 22.89, -1.05, 11.89], [239.58, -123.97, -0.25, 3.18], [176.48, -145.42, -1.99, 9.78], [121.79, -163.1, -0.47, 18.94], [324.37, -163.45, 2.74, 2.08], [32.79, -75.74, 0.35, 9.38], [302.37, -173, 2.76, 15.59], [236.98, -133.26, 0.52, 8.61], [-60.29, 14.11, 0.56, 2.04], [106.62, -179.67, 2.11, 15.11], [-257.99, -175.35, -0.73, 6.28], [21.23, 5.12, -2.25, 5.83], [98.56, -68.75, -1.22, 7.01], [-158.24, 19.92, 3.12, 12.24], [252.78, -97.44, -0.22, 13.76], [16.68, -80.38, 2.94, 3.22], [-95.41, -46.09, -2.04, 1.9], [-255.33, -171.46, -0.25, 7.11], [108.65, -74.27, -2.38, 5.28], [-236.31, -148.66, -0.14, 5.7], [-161.18, 0.52, 0.17, 7.93], [327.95, -135.04, 2.02, 11.92], [-128.52, 4.21, -1.98, 7.06], [-99.08, -86.01, -0.71, 18.51], [256.72, -24.21, -0.49, 3.87], [-25.57, 10.46, -2.16, 17.83], [-117.85, -40.83, 1.88, 7.02], [-61.4, -10.97, -0.03, 3.93], [-142.34, 1.41, -2.18, 8.45], [271.6, 1.62, -0.86, 2.23], [-261.6, -176.67, 0.08, 3.9], [-257.17, -177.18, -0.53, 8.15], [49, -18.8, -2.1, 6.14], [15.9, -60.02, 1.82, 20.26], [33.91, -18.76, -1.89, 15.19], [65.57, -18.61, 2.84, 1.77], [61.83, -26.63, -2.82, 2.74], [313.85, -176.09, 2.72, 3.9], [-242.73, -26.41, 0.34, 13.73], [116.58, -156.19, -0.19, 11.62], [308.38, -148.35, 2.7, 22.24], [310.5, 37.29, -0.9, 9.04], [10.73, 12.24, -2.06, 7.8], [-127.42, 3.49, -1.81, 7.39], [-231.36, -32.49, -2.27, 16.57], [318.13, -185.88, -2.4, 1.36], [-244.16, -48.58, 0.73, 1.83], [-149.97, -51.73, -0.05, 11.38], [143.27, -110.89, -2.8, 6.09], [-129.83, 0.8, -1.16, 10.4], [-101.41, -0.78, 1.92, 14.41], [-97.34, 22.32, 2.43, 4.72], [-97.23, 12.1, -2.16, 6.7], [158.41, -149.36, -2.1, 24.11]];
  const sea = $("tide");
  const paint = context2d(sea);
  const banks = [[-258, -100, 124, 0.24], [-85, -158, 142, 0.29], [29, -142, 70, 0.26], [-139, 97, 103, 0.29], [38, 172, 98, 0.26], [287, 83, 116, 0.35], [274, -175, 97, 0.35], [-122, -32, 59, 0.16], [114, 39, 64, 0.21]];
  const atmosphere = banks.map(([x, y, width, alpha], i) => {
    const img = document.createElement("img");
    img.alt = "";
    img.src = clouds[i % 2];
    img.style.cssText = "--speed:" + (39 + i * 5) + "s;--delay:-" + i * 17 + "s;opacity:" + alpha;
    $("sky").append(img);
    return img;
  });
  const waveData = waterSamples.map(([x, y, angle, d], i) => [x, y, Math.cos(angle), Math.sin(angle), d, i * 1.61803 % 1]);
  let ratio = 1;
  let lastPaint = -500;
  let skyFrame = 0;
  function placeWeather() {
    ratio = Math.min(devicePixelRatio, 1.5);
    if (paint && (sea.width !== Math.round(W * ratio) || sea.height !== Math.round(H * ratio))) {
      sea.width = Math.round(W * ratio);
      sea.height = Math.round(H * ratio);
      paint.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    atmosphere.forEach((img, i) => {
      const [x, y, w] = banks[i], [a, b] = P(x, y);
      img.style.width = Math.min(W * 0.37, w * k) + "px";
      img.style.left = a + "px";
      img.style.top = b + "px";
    });
    lastPaint = -500;
    if (reduce.matches) ocean(0);
  }
  function ocean(time) {
    if (!paint) return;
    paint.clearRect(0, 0, W, H);
    paint.lineCap = "round";
    paint.strokeStyle = "#c3fff7";
    const scale = Math.min(2.1, Math.sqrt(k));
    for (const [x, y, nx, ny, d, key] of waveData) {
      const phase = (time * (0.12 + 0.105 * key) + key * 49) % 1;
      const fall = Math.sin(phase * Math.PI), move = (0.5 - phase) * Math.min(1.72, d * 0.83);
      const u = offsetX + (x - cx + move * nx) * k, v = offsetY + (y - cy + move * ny) * k;
      if (u < 0 || v < 0 || u > W || v > H) continue;
      const length = scale * (0.45 + 1.55 * key) * fall;
      paint.globalAlpha = (0.11 + 0.43 * Math.pow(0.86, d)) * fall * fall;
      paint.lineWidth = 0.5 + scale * 0.45;
      paint.beginPath();
      paint.moveTo(u + ny * length, v - nx * length);
      paint.quadraticCurveTo(u + nx * 0.8, v + ny * 0.8, u - ny * length, v + nx * length);
      paint.stroke();
      if (key > 0.93) {
        const flash = Math.max(0, Math.sin(key * 534 + time * 2.2)) ** 8;
        paint.globalAlpha = flash * fall * 0.9;
        paint.fillStyle = "#ffefc4";
        paint.fillRect(u - 2, v, 4, 1);
        paint.fillRect(u - 0.5, v - 1, 1, 3);
      }
    }
    if (!compact() && zoom < 1.9) {
      paint.strokeStyle = "#f7ffed";
      paint.lineWidth = 1.15;
      const arc2 = time * 0.072;
      for (let j = 0; j < 5; j++) {
        const [x, y] = P(-59 + Math.sin(arc2) * 25 - j * 5.4, -51 + Math.cos(arc2) * 13 + (j % 2 ? -1 : 1) * j * 2.2);
        const lift = 2.7 + Math.sin(time * 5.8 + j) * Math.max(0, Math.sin(time * 1.7 + j)) * 3;
        paint.globalAlpha = 0.76 - j * 0.06;
        paint.beginPath();
        paint.moveTo(x - 5, y - lift);
        paint.quadraticCurveTo(x - 1, y - 2, x, y);
        paint.quadraticCurveTo(x + 1, y - 2, x + 5, y - lift);
        paint.stroke();
      }
    }
    paint.globalAlpha = 1;
  }
  function waveLoop(now) {
    if (reduce.matches || document.hidden || $("finale").open || $("diploma").open || $("prologue").open || $("memory").open || !$("journey").hidden) {
      skyFrame = 0;
      return;
    }
    if (now - lastPaint > 42) {
      ocean(now / 1e3);
      lastPaint = now;
    }
    skyFrame = requestAnimationFrame(waveLoop);
  }
  function wake() {
    if (paint && !skyFrame && !reduce.matches) skyFrame = requestAnimationFrame(waveLoop);
    if (reduce.matches) ocean(0);
  }
  document.addEventListener("visibilitychange", wake);
  onMotionChange(wake);
  function travelLight(index) {
    const fx = $("ambience");
    fx.replaceChildren();
    if (reduce.matches) return;
    const kinds = ["mangrove", "office", "factory", "garden", "pearl", "storm", "coast"];
    fx.className = kinds[index];
    const rand = (i) => Math.abs(Math.sin((i + 1) * 438.652 + index * 29.7) * 9451) % 1;
    for (let i = 0; i < [44, 3, 4, 38, 53, 80, 4][index]; i++) {
      const e = document.createElement("i");
      let x = rand(i) * 100, y = rand(i + 95) * 100, s = 0.42 + rand(i + 22), d = 2 + rand(i + 42) * 3;
      if (index === 0 || index === 4) y = 64 + y * 0.34;
      if (index === 1) y = 16 + i * 32;
      if (index === 2) {
        x = 46 + i * 4;
        y = 39;
      }
      if (index === 3) {
        y = 10 + y * 0.8;
        d *= 1.65;
      }
      if (index === 5) d = 0.6 + rand(i + 61) * 0.48;
      if (index === 6) {
        x = 65 + i * 7;
        y = 11 + rand(i) * 13;
        d = 6 + i;
      }
      e.style.cssText = "left:" + x + "%;top:" + y + "%;--size:" + s + ";--period:" + d + "s;--delay:-" + rand(48 + i) * d + "s";
      fx.append(e);
    }
  }
  const props = [[], [], ["../sharjah-waste-warriors/rich/bottle.webp", "../sharjah-waste-warriors/rich/flakes.webp", "../sharjah-waste-warriors/rich/spool.webp"], ["../ajman-hidden-world/asters.webp", "../ajman-hidden-world/insects.webp"], ["../umm-al-quwain-pearl/art/spat.webp"], [], ["../fujairah-2050/art/plan.webp"]];
  const aims = [0.6, 0.69, 0.74, 0.62, 0.66, 0.68, 0.69];
  function loadArt(i, render) {
    if (i === 5 && !mistBank) {
      mistBank = new Image();
      mistBank.src = bank;
    }
    return props[i].map((src) => {
      const img = new Image();
      img.onload = render;
      img.src = src;
      return img;
    });
  }
  const ready = (img) => (img == null ? void 0 : img.complete) && img.naturalWidth;
  function ease(x) {
    x = Math.min(1, Math.max(0, x));
    return x * x * (3 - 2 * x);
  }
  const { sin: wave, cos: arc } = Math;
  function drawRestoration(c, i, t2, art, brush, full) {
    if (i === 2) workshop(c, t2, art, brush, full);
    if (i === 3) garden(c, t2, art, brush);
    if (i === 4) reef(c, t2, art, brush);
    if (i === 5) wadi(c, t2, brush);
    if (i === 6) coast(c, t2, art, brush);
  }
  function workshop(c, t2, art, { oval, glow }, full) {
    const stack = full && c.canvas.width / c.canvas.height < 1.05;
    const right = stack ? 1120 : 1190;
    for (let j = 0; j < 3; j++) {
      const x = right + (stack ? 0 : (j - 1) * 276), y = stack ? 196 + j * 215 : 398;
      const reveal = ease((t2 - 0.82 * j - 0.2) / 0.65), r = stack ? 86 : 111;
      c.save();
      c.translate(x, y);
      if (j) {
        const dx = stack ? 0 : -276, dy = stack ? -215 : 0;
        const start2 = stack ? [0, dy + r] : [dx + r, 0], end = stack ? [0, -r] : [-r, 0];
        c.strokeStyle = "#fff2c66b";
        c.lineWidth = 5;
        c.beginPath();
        c.moveTo(...start2);
        c.lineTo(...end);
        c.stroke();
        c.strokeStyle = "#ffdb8a";
        c.beginPath();
        c.moveTo(...start2);
        c.lineTo(start2[0] + (end[0] - start2[0]) * reveal, start2[1] + (end[1] - start2[1]) * reveal);
        c.stroke();
      }
      glow(c, 0, 0, r * 1.6, "#061827");
      oval(c, 0, 0, r, r, "#052635f5");
      c.strokeStyle = "#ffdf91";
      c.lineWidth = 4;
      c.beginPath();
      c.arc(0, 0, r, -Math.PI / 2, Math.PI * (2 * reveal - 0.5));
      c.stroke();
      if (ready(art[j])) {
        const w = r * 1.65, h = w * art[j].height / art[j].width;
        c.globalAlpha = 0.15 + 0.85 * reveal;
        c.drawImage(art[j], -w / 2, -h / 2 + (1 - reveal) * 16, w, h);
      }
      c.restore();
    }
    const light = (t2 % 6 - 3) * 680;
    if (light > 0) {
      const g = c.createLinearGradient(light - 170, 0, light + 160, 60);
      g.addColorStop(0, "#fff6bd00");
      g.addColorStop(0.5, "#fff2aa33");
      g.addColorStop(1, "#fff6bd00");
      c.fillStyle = g;
      c.fillRect(0, 565, 1672, 376);
    }
  }
  function garden(c, t2, [flowers, bee], { oval, noise }) {
    if (!ready(flowers)) return;
    function flower(k2, x, y, w, angle) {
      c.save();
      c.translate(x, y);
      c.rotate(angle);
      c.drawImage(flowers, k2 % 3 * 512, k2 > 2 ? 512 : 0, 512, 512, -w / 2, -w / 2, w, w);
      c.restore();
    }
    for (let j = 0; j < 18; j++) {
      const x = 265 + j * 81 + noise(j) * 44, y = 558 + j % 3 * 104 + noise(j + 20) * 83;
      const growth = ease((t2 - 0.16 * noise(j) * 12) / 1.5), w = (y - 410) * 0.54;
      const top = y - w * (0.38 + 0.63 * growth), tilt = wave(t2 * 1.6 + j) * 0.055;
      oval(c, x - w * 0.29, y, w * 0.82, 0.11 * w, "#35230b64");
      c.strokeStyle = "#688133";
      c.lineWidth = w * 0.033;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x - w * 0.09, y - w * 0.53, x + tilt * w, top);
      c.stroke();
      flower(j % 3 + 3, x, y - 0.27 * w, w * 1.18, tilt * 0.25);
      flower(j % 3, x + tilt * w, top, w * (0.15 + growth * 0.78), tilt);
    }
    for (let j = 0; j < 3; j++) {
      const a = t2 * 0.61 + 2 * j, x = 1080 + 310 * wave(a), y = 392 + 64 * arc(2 * a) + j * 42 + 8 * wave(t2 * 4);
      c.save();
      c.translate(x, y);
      c.scale(arc(a) < 0 ? -1 : 1, 1);
      c.rotate(0.07 * wave(4 * t2));
      if (j && ready(bee)) {
        c.drawImage(bee, 0, 92, 627, 435, -43, -25, 86, 60);
        for (let d = 0; d < 2; d++) {
          c.save();
          c.rotate(0.86 + 0.61 * wave(t2 * 40 + d * 0.5));
          c.drawImage(bee, 628, 186, 626, 260, -64, -14, 69, 28);
          c.restore();
        }
      } else {
        c.rotate(-0.32);
        oval(c, 0, 0, 20, 3, "#291d14");
        for (let d of [-1, 1]) {
          c.save();
          c.scale(1, d * (0.58 + 0.42 * wave(t2 * 15)));
          for (const [u, v, r] of [[-8, 19, 17], [14, 28, 21]]) {
            oval(c, u, v, r, r * 1.22, "#271f20");
            oval(c, u, v, r * 0.8, r * 0.96, "#ed932d");
            oval(c, u + 3, v + 4, r * 0.45, r * 0.62, "#ffc75d");
            for (let k2 = -1; k2 < 2; k2++) oval(c, u + k2 * 7, v + r - 2, 1.6, 1.6, "#fff0cb");
          }
          c.restore();
        }
      }
      c.restore();
    }
    for (let j = 0; j < 55; j++) {
      c.globalAlpha = 0.6 * noise(j);
      oval(c, 200 + noise(73 + j) * 1400 + 30 * wave(t2 + j), 300 + noise(j) * 380 + 26 * arc(t2 * 0.7 + j), 2, 2, "#fff0ad");
    }
  }
  function reef(c, t2, [shells], { noise, oval }) {
    if (ready(shells)) {
      for (let j = 0; j < 42; j++) {
        const x = 1165 + noise(j) * 495, y = 588 + (x - 1165) * 0.13 + noise(j + 70) * 207;
        const size = 26 + ease((t2 - 0.063 * j) / 2) * noise(j + 25) * 97;
        c.save();
        c.translate(x, y);
        c.rotate(noise(j + 33) * 1.1 - 0.57);
        c.globalAlpha = 0.84;
        oval(c, 0, 4, size * 0.58, size * 0.27, "#07313599");
        c.drawImage(shells, j % 2 * 627, Math.floor(j / 2) % 2 * 627, 627, 627, -size * 0.5, -size * 0.8, size, size);
        c.restore();
      }
    }
    for (let j = 0; j < 12; j++) {
      let x = 1820 - (t2 * 94 + noise(j + 9) * 345 + 100) % 2080, y = 330 + noise(j + 88) * 214 + 21 * wave(t2 + j);
      c.save();
      c.translate(x, y);
      c.scale(0.7 + noise(j) * 0.6, 0.7 + noise(j) * 0.6);
      c.rotate(0.08 * wave(t2 * 1.6 + j));
      c.globalAlpha = 0.81;
      const fin = 31 + 9 * wave(t2 * 9 + j);
      c.fillStyle = "#ebc760";
      c.beginPath();
      c.moveTo(17, 0);
      c.lineTo(fin, -12);
      c.lineTo(fin - 3, 0);
      c.lineTo(fin, 12);
      c.fill();
      let g = c.createLinearGradient(0, -14, 0, 14);
      g.addColorStop(0, "#10617a");
      g.addColorStop(0.5, "#d4e6ca");
      g.addColorStop(1, "#629e9c");
      oval(c, 0, 0, 24, 13, g);
      oval(c, 0, 1, 22, 1, "#fce189");
      oval(c, -15, -3, 2, 2, "#04363e");
      c.restore();
    }
    c.globalCompositeOperation = "screen";
    for (let j = 0; j < 5; j++) {
      c.save();
      c.translate(206 + j * 98, 0);
      c.rotate(-0.52 - 0.1 * wave(0.45 * t2 + j));
      const g = c.createLinearGradient(-100, 0, 100, 0);
      g.addColorStop(0, "#ffe29600");
      g.addColorStop(0.5, "#ffecaa1f");
      g.addColorStop(1, "#ffe29600");
      c.fillStyle = g;
      c.fillRect(-100, 0, 200, 1200);
      c.restore();
    }
    for (let j = 0; j < 140; j++) {
      const y = 920 - (t2 * 16 + noise(j) * 928) % 925;
      c.globalAlpha = noise(j + 41) * 0.62;
      oval(c, noise(j * 9) * 1660 + 12 * wave(t2 + j), y, 1.65, 1.65, "#caffee");
    }
  }
  function wadi(c, t2, { noise, oval, glow }) {
    const clear = ease((t2 - 0.4) / 4.5), level = 1 - clear;
    c.fillStyle = "rgba(3,21,45," + level * 0.49 + ")";
    c.fillRect(0, 0, 1672, 941);
    const channel = new Path2D("M915 -25 Q796 39 738 80 T659 179 Q642 232 747 344 T761 530 Q665 579 794 687 T682 984");
    c.save();
    c.strokeStyle = "#49312451";
    c.lineWidth = 116;
    c.globalAlpha = 1 - 0.74 * clear;
    c.stroke(channel);
    c.strokeStyle = "#856c4c";
    c.lineWidth = 36 + 76 * level;
    c.stroke(channel);
    c.strokeStyle = "#ccb78d";
    c.lineWidth = 10 + 32 * level;
    c.setLineDash([31, 23, 6, 28]);
    c.lineDashOffset = -t2 * 104;
    c.stroke(channel);
    c.restore();
    c.save();
    c.translate(444, 304);
    c.transform(1, -0.25, 0, 0.49, 0, 0);
    c.scale(0.67 + 0.3 * ease(t2 * 0.7), 0.67 + 0.3 * ease(t2 * 0.7));
    const pool = c.createLinearGradient(0, -160, 0, 160);
    pool.addColorStop(0, "#594f40");
    pool.addColorStop(1, "#b19979");
    oval(c, 0, 0, 168, 136, pool);
    for (let j = 0; j < 57; j++) {
      c.globalAlpha = 0.3 * noise(j);
      oval(c, 212 * noise(j + 9) - 102, 157 * noise(j + 18) - 80 + 2 * wave(t2 * 2 + j), 15, 2, "#fff9cf");
    }
    c.restore();
    if (ready(mistBank)) {
      c.globalAlpha = 0.62 * level;
      c.drawImage(mistBank, -370 - 560 * clear, -335, 1560, 920);
      c.globalAlpha = 1;
    }
    if (level > 0.01) {
      c.strokeStyle = "#dcf1ff88";
      c.lineWidth = 2;
      for (let j = 0; j < 390; j++) {
        const y = (t2 * 1010 + noise(7 * j) * 1010) % 1010, x = noise(j + 2) * 1950 - y * 0.16;
        c.globalAlpha = level * noise(j);
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x - 4, y + 32);
        c.stroke();
      }
    }
    c.globalAlpha = 0.56 * clear;
    glow(c, 520, 140, 740, "#ffe2a65e");
  }
  function coast(c, t2, [before], { glow, noise, oval }) {
    const built = ease((t2 - 0.52) / 2.65);
    if (ready(before) && built < 1) {
      c.globalAlpha = 1 - built;
      c.drawImage(before, 0, 0, 1672, 941);
      c.globalAlpha = 1;
    }
    c.save();
    c.scale(2, 2);
    c.globalCompositeOperation = "screen";
    for (let j = 0; j < 90; j++) {
      const y2 = 100 + 362 * noise(j), x2 = 804 - 18e-4 * (y2 - 140) ** 2 + 80 * noise(j + 1);
      c.globalAlpha = 0.46 * (0.5 + 0.5 * wave(t2 * 3 + j)) ** 3;
      oval(c, x2, y2, noise(j) * 5, 0.6, "#fffac9");
    }
    c.globalAlpha = built * 0.8;
    for (let j = 0; j < 3; j++) {
      const q = Math.max(0, arc(t2 * 1.45 - j * 0.62)) ** 16;
      glow(c, [181, 257, 297][j], [263, 250, 268][j], 10 + 23 * q, "rgba(193,237,255," + q + ")");
    }
    c.restore();
    let p = t2 % 14 / 14, x = 1480 - 250 * p, y = 184 + 70 * p;
    c.save();
    c.globalAlpha = Math.min(1, p * 12, (1 - p) * 12);
    c.translate(x, y);
    c.rotate(-0.28);
    oval(c, -4, 8, 23, 7, "#001b254d");
    c.fillStyle = "#036b69";
    c.fillRect(-20, -8, 40, 16);
    c.fillStyle = "#112739";
    c.fillRect(-19, -5, 37, 8);
    c.fillStyle = "#dce8e7";
    c.fillRect(-18, -10, 37, 6);
    for (let k2 = -12; k2 < 17; k2 += 7) {
      c.fillStyle = "#7ba2ab";
      c.fillRect(k2, -4, 1, 7);
    }
    for (let k2 of [-12, 12]) oval(c, k2, 8, 3, 3, "#122032");
    c.restore();
  }
  let mistBank;
  const clips = [null, null, null, "ajman-hidden-world/sound/aj-foley.mp3", "umm-al-quwain-pearl/sound/water.mp3", "ras-al-khaimah-before-the-flood/audio/seal.mp3", "fujairah-2050/sound/reward.mp3"];
  let ambient = null;
  let soundOn = false;
  try {
    soundOn = localStorage.getItem("sevenEmirates:map:ambience") === "on";
  } catch (e) {
  }
  function stopAmbience() {
    if (!ambient) return;
    ambient();
    ambient = null;
  }
  function playAmbience(i) {
    try {
      startSound(i);
    } catch (e) {
      soundOn = false;
      $("soundscape").hidden = true;
    }
  }
  function startSound(i) {
    stopAmbience();
    const button = $("soundscape");
    button.hidden = i < 2 || !localGames || offline;
    if (button.hidden) return;
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3Z ' + (soundOn ? "M16 8q4 4 0 8 M19 5q7 7 0 14" : "M16 9l6 6m-6 0 6-6") + '"/></svg>';
    label("soundscape", soundOn ? t("Mute scene", "\u0643\u062A\u0645 \u0627\u0644\u0635\u0648\u062A") : t("Play sound", "\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0635\u0648\u062A"));
    if (!soundOn) return;
    if (i === 2) {
      const AudioEngine = window.AudioContext || window.webkitAudioContext;
      if (!AudioEngine) return;
      const ctx2 = new AudioEngine();
      for (let j = 0; j < 3; j++) {
        const samples = ctx2.createBuffer(1, Math.ceil(ctx2.sampleRate * 0.24), ctx2.sampleRate), a = samples.getChannelData(0);
        for (let k2 = 0; k2 < a.length; k2++) a[k2] = (Math.random() - 0.5) * 0.14 * Math.exp(-k2 / a.length * 7);
        const source = ctx2.createBufferSource(), filter = ctx2.createBiquadFilter();
        source.buffer = samples;
        filter.frequency.value = 1100 + j * 390;
        source.connect(filter).connect(ctx2.destination);
        source.start(ctx2.currentTime + 0.48 + j * 0.82);
      }
      ambient = () => ctx2.close();
      return;
    }
    const player = new Audio("../" + clips[i]);
    const release = () => {
      player.pause();
      player.removeAttribute("src");
      player.load();
    };
    ambient = release;
    player.volume = 0.26;
    player.play().catch(() => {
      if (ambient === release) {
        soundOn = false;
        playAmbience(i);
      }
    });
  }
  $("soundscape").onclick = () => {
    soundOn = !soundOn;
    try {
      localStorage.setItem("sevenEmirates:map:ambience", soundOn ? "on" : "off");
    } catch (e) {
    }
    playAmbience(sceneId);
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAmbience();
  });
  function createHabitat() {
    const { sin, cos, PI } = Math, turn = 2 * PI;
    function noise(i) {
      let n = sin(i * 12.988 + 2.4) * 43758.5453;
      return n - Math.floor(n);
    }
    function oval(c, x, y, a, b, color) {
      c.fillStyle = color;
      c.beginPath();
      c.ellipse(x, y, a, b, 0, 0, turn);
      c.fill();
    }
    function glow(c, x, y, r, col) {
      const light = c.createRadialGradient(x, y, 0, x, y, r);
      light.addColorStop(0, col);
      light.addColorStop(1, "#ffcd7500");
      c.fillStyle = light;
      c.fillRect(x - r, y - r, r * 2, r * 2);
    }
    function part(outline, colors2, detail) {
      const layer = document.createElement("canvas");
      layer.width = layer.height = 480;
      const c = layer.getContext("2d");
      c.translate(240, 240);
      c.scale(3, 3);
      const contour = new Path2D(outline), g = c.createLinearGradient(-11, -18, 14, 49);
      colors2.forEach((color, i) => g.addColorStop(i / (colors2.length - 1), color));
      c.fillStyle = g;
      c.fill(contour);
      c.lineWidth = 1.6;
      c.strokeStyle = "#d9d697";
      c.stroke(contour);
      c.clip(contour);
      detail(c);
      return layer;
    }
    function scales(c) {
      for (let i = 0; i < 15; i++) for (let j = -6; j < 7; j++) {
        const x = j * 6 + 3 * (i % 2), y = i * 5 - 11;
        oval(c, x, y, 2.72, 2.2, noise(i * 20 + j) > 0.52 ? "#203e31a8" : "#375331a1");
      }
    }
    const skin = ["#244d3f", "#839363", "#afb57b", "#677c42"];
    const arm = part("M-8 -6 Q4 -14 10 0 C16 12 10 40 -12 55 Q-20 62 -16 50 Q-10 27 -14 23 Q-16 17 -8 -6Z", skin, scales);
    const foot = part("M4 -5 Q11 2 6 11 C4 16 -1 23 -14 24 Q-23 9 -7 0Z", skin, scales);
    const head = part("M-17 -7 L-5 -7 Q4 -13 14 -6 Q23 0 14 6 Q4 13 -5 7 L-17 7Z", skin, (c) => {
      scales(c);
      for (let d of [-1, 1]) {
        oval(c, 10, 6 * d, 3, 2.3, "#c2bb7b");
        oval(c, 10.7, 6 * d, 2.25, 1.7, "#0a1b15");
        oval(c, 11, 5.6 * d, 0.6, 0.5, "#ffd");
      }
    });
    const shell = part("M-46 0 C-42 -15 -24 -29 -1 -31 C29 -33 39 -15 38 0 C39 15 29 33 -1 31 C-24 29 -42 15 -46 0Z", ["#344c36", "#958150", "#173729"], (c) => {
      for (let k2 = 0; k2 < 24; k2++) {
        const u = k2 * turn / 24;
        c.strokeStyle = "#c5c68ba6";
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(50 * cos(u), 38 * sin(u));
        c.stroke();
      }
      const plates = ["M-41 0L-35 -9 -28 -8 -22 0 -28 8 -35 9Z", "M-22 0L-28 -8 -15 -12 -7 0 -15 12 -28 8Z", "M-7 0L-15 -12 3 -13 12 0 3 13 -15 12Z", "M12 0L3 -13 21 -10 28 0 21 10 3 13Z", "M28 0L21 -10 31 -12 Q38 0 31 12L21 10Z"];
      for (const s of [-1, 1]) {
        c.save();
        c.scale(1, s);
        for (const shape of ["M-35 -9Q-26 -21 -16 -22L-15 -12 -28 -8Z", "M-16 -22Q-8 -26 2 -27L3 -13 -15 -12Z", "M2 -27 Q11 -28 20 -24L21 -10 3 -13Z", "M20 -24Q28 -20 31 -12L21 -10Z", ...plates]) {
          let p = new Path2D(shape);
          c.fillStyle = "#414526";
          c.fill(p);
          c.strokeStyle = "#aa9f64";
          c.lineWidth = 1;
          c.stroke(p);
        }
        c.restore();
      }
      for (let i = 0; i < 640; i++) oval(c, 82 * noise(i) - 44, 60 * noise(i + 787) - 30, noise(i * 21) * 2, 0.55, "#e6bb6044");
      let gloss = c.createRadialGradient(9, -11, 1, 3, 0, 37);
      gloss.addColorStop(0, "#ffffa87b");
      gloss.addColorStop(0.65, "#93994e1a");
      gloss.addColorStop(1, "#061f1fa4");
      c.fillStyle = gloss;
      c.fillRect(-50, -40, 95, 80);
    });
    function sprite(c, layer) {
      c.drawImage(layer, -80, -80, 160, 160);
    }
    function swim(c, t2, j, radius) {
      const beat = 2.32 * t2 + j * 4.1;
      const theta = [0.43, 3.18, 4.72][j] + t2 * 0.237 + 0.022 * sin(beat);
      const x = 1020 + radius * sin(theta), y = 575 + 125 * cos(theta) + 12 * sin(theta * 3 + j);
      const facing = Math.atan2((-125 * sin(theta) + 36 * cos(theta * 3 + j)) / 0.68, radius * cos(theta));
      const size = [1.47, 1.15, 0.81][j] * (0.95 + 0.24 * cos(theta));
      const depth = 0.54 - 0.34 * cos(beat * 0.47 + j * 6) + 0.09 * sin(beat);
      c.save();
      c.translate(x, y);
      c.scale(size, size * 0.68);
      c.save();
      c.translate(-18 * depth, 19 * depth + 10);
      c.rotate(facing);
      const shade = c.createRadialGradient(0, 0, 8, 0, 0, 66);
      shade.addColorStop(0, "#00312d69");
      shade.addColorStop(1, "#01282800");
      oval(c, 0, 0, 66, 66, shade);
      c.restore();
      c.save();
      c.rotate(facing);
      c.globalAlpha = 0.98 - 0.37 * depth;
      for (let side of [-1, 1]) {
        c.save();
        c.scale(1, side);
        c.translate(-27, 14);
        c.rotate(0.64 + 0.16 * sin(theta * 3 + side));
        sprite(c, foot);
        c.restore();
        let f = beat + 0.075 * side, phase = f - 0.41 * sin(f);
        c.save();
        c.scale(1, side);
        c.translate(19, side * sin(f) * 1.8 + 18);
        c.rotate(0.22 - 0.89 * cos(phase) + 0.14 * side * sin(theta));
        c.scale(0.87 + 0.11 * cos(phase), 0.88 - 0.19 * sin(phase));
        c.rotate(0.12 * sin(phase - 0.8));
        sprite(c, arm);
        c.restore();
      }
      c.save();
      c.translate(42 + 2 * cos(beat * 0.47), 0);
      c.rotate(-0.18 + 0.05 * sin(beat));
      sprite(c, head);
      c.restore();
      sprite(c, shell);
      c.globalAlpha = 0.06 + 0.14 * depth;
      oval(c, -2, 0, 41, 30, "#30b7a4");
      c.restore();
      c.restore();
    }
    function inlet(c, t2, radius) {
      for (let j = 2; j >= 0; j--) swim(c, t2, j, radius);
      for (let i = 0; i < 440; i++) {
        const x = 488 + noise(i) * 1170, y = 350 + (x - 488) * 0.068 + 350 * noise(i + 80);
        const p = i * 713 + t2 * (1.6 + noise(i) * 1.4);
        c.globalAlpha = (0.5 + 0.5 * cos(p)) ** 8 * (0.08 + 0.52 * noise(i * 7));
        oval(c, x + sin(p * 0.51) * 4, y + sin(p) * 1.2, 1 + noise(i * 5) * 7, 0.5 + noise(i) * 0.7, "#fff5c9");
      }
      c.globalAlpha = 1;
    }
    const facades = [[202, 213, 273, 300], [233, 242, 258, 300], [286, 304, 244, 303], [339, 366, 289, 325], [370, 381, 250, 325], [416, 423, 261, 322], [442, 465, 255, 310], [449, 459, 222, 249], [489, 504, 277, 317], [552, 561, 272, 308], [559, 565, 226, 270], [565, 575, 182, 309], [570, 578, 111, 180], [579, 582, 92, 309], [585, 589, 136, 270], [590, 594, 193, 299], [596, 600, 244, 309], [602, 606, 280, 310], [631, 646, 270, 294], [664, 678, 278, 295], [690, 722, 241, 296], [711, 722, 225, 241], [749, 765, 265, 312], [806, 820, 213, 278], [823, 834, 203, 290]];
    const panes = facades.flatMap(([x, end, y, bottom], j) => {
      const rows = [];
      for (let row = y; row < bottom; row += 4) {
        const key = Math.floor(row / 17) * 91 + j * 119;
        const off = 1.05 + 2.65 * noise(j + 53) + 0.48 * noise(key);
        for (let u = x; u < end - 1; u += 2.8) {
          const n = noise(row * 84 + u);
          if (n > 0.18) rows.push([u, row, n, noise(key) > 0.17 ? off : Infinity]);
        }
      }
      return rows;
    });
    function city(c, t2) {
      c.save();
      c.scale(2, 2);
      c.globalCompositeOperation = "lighter";
      for (const [x, y, n, off] of panes) {
        if (t2 >= off + 0.21) continue;
        c.globalAlpha = (0.3 + 0.65 * n) * Math.min(1, (off + 0.21 - t2) / 0.21);
        c.fillStyle = n > 0.42 ? "#ffd182" : "#aabbcd";
        c.fillRect(x, y, 1.72, 2.1);
        c.globalAlpha *= 0.19;
        c.fillRect(x - 0.7, y - 0.5, 3.5, 3.4);
      }
      for (let j = 0; j < 10; j++) {
        const d = j % 2, u = (t2 * (0.089 + 0.018 * noise(j)) + noise(13 * j)) % 1;
        const p = d ? u : 1 - u, x = 702 + 140 * p, y = 337 - 29 * p + 3 * p * p + 2.5 * d;
        c.globalAlpha = Math.min(1, (1 - p) * 9, p * 9);
        glow(c, x, y, 4, d ? "#ff4928" : "#fff4b9");
        oval(c, x, y, 0.95, 0.55, d ? "#ff6236" : "#fffbe3");
      }
      c.globalAlpha = 0.85 * Math.max(0, cos(t2 * 2.5)) ** 8;
      glow(c, 577.6, 5, 4, "#ff663b");
      oval(c, 577.6, 5, 0.7, 0.7, "#ff8360");
      for (let i = 0; i < 570; i++) {
        let phase = 3.5 * t2 + i * 23;
        const x = [282, 346, 454, 553, 579, 600, 632, 641, 672, 720, 733, 747, 763, 797, 822][i % 15];
        const y = 353 + 115 * noise(i);
        c.globalAlpha = (0.5 + 0.5 * sin(phase)) ** 4 * (0.38 - 2e-3 * (y - 353));
        oval(c, x + (noise(i * 13) - 0.5) * (9 + (y - 353) * 0.12) + sin(phase * 0.5) * 1.2, y + cos(phase) * 0.5, 1 + 3 * noise(3 * i), 0.54, "#ffbd60");
      }
      c.restore();
    }
    function paint2(i, canvas, full, t2) {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      const ratio2 = Math.min(2, devicePixelRatio), cw = Math.round(w * ratio2), ch = Math.round(h * ratio2);
      if (cw !== canvas.width || ch !== canvas.height) {
        canvas.width = cw;
        canvas.height = ch;
      }
      const c = context2d(canvas);
      if (!c) return;
      const s = Math.max(cw / 1672, ch / 941);
      c.resetTransform();
      c.clearRect(0, 0, cw, ch);
      c.setTransform(s, 0, 0, s, (cw - 1672 * s) * (full ? aims[i] : 0.5), (ch - 941 * s) * (full && i === 1 ? 0 : 0.5));
      if (i >= 2) {
        c.save();
        if (i === 5 || i === 6) {
          c.translate(1672, 0);
          c.scale(-1, 1);
        }
        drawRestoration(c, i, t2, active.art, { noise, oval, glow }, full);
        c.restore();
      } else if (i) city(c, t2);
      else inlet(c, t2, Math.max(155, Math.min(326, cw / s * 0.34)));
    }
    let active, frame, previous;
    function stop() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      active = null;
    }
    function render() {
      if (active) paint2(active.i, active.canvas, active.full, reduce.matches ? 7 : active.time);
    }
    const observer = observeSize(render);
    function tick(now) {
      if (!active || document.hidden || reduce.matches) return;
      if (now - previous >= 1e3 / (active.full ? 65 : 26)) {
        active.time += Math.min(0.075, (now - previous) / 1e3);
        previous = now;
        render();
      }
      frame = requestAnimationFrame(tick);
    }
    function resume() {
      cancelAnimationFrame(frame);
      if (!active || document.hidden) return;
      previous = performance.now();
      render();
      if (!reduce.matches) frame = requestAnimationFrame(tick);
    }
    function play(i, canvas, full, startTime = 0) {
      if (!full && (active == null ? void 0 : active.canvas) === canvas && active.i === i) return;
      stop();
      active = { i, canvas, full, time: full ? startTime : 7, art: loadArt(i, render) };
      if (full && i >= 2) {
        const session = active;
        Promise.all(session.art.map((img) => img.decode().catch(() => {
        }))).then(() => {
          if (session === active) {
            active.time = startTime;
            resume();
          }
        });
      }
      observer.observe(canvas);
      resume();
    }
    document.addEventListener("visibilitychange", resume);
    onMotionChange(() => {
      $("revisit").hidden = reduce.matches;
      resume();
    });
    return { play, stop, paint: paint2 };
  }
  let habitat;
  function pauseScene() {
    if (habitat) habitat.stop();
  }
  function animateHaven(index, canvas, full, startTime = 0) {
    if (habitat === null) return;
    try {
      if (!habitat) {
        if (!context2d(canvas) || typeof Path2D !== "function") {
          habitat = null;
          return;
        }
        habitat = createHabitat();
      }
      habitat.play(index, canvas, full, startTime);
    } catch (error) {
      pauseScene();
      habitat = null;
      console.warn("Showing the still panorama.", error);
    }
  }
  const badges = [
    ["Mangrove Guardian", "\u062D\u0627\u0631\u0633\u0629 \u0627\u0644\u0642\u0631\u0645"],
    ["Energy Hero", "\u0628\u0637\u0644\u0629 \u0627\u0644\u0637\u0627\u0642\u0629"],
    ["Recycling Champion", "\u0628\u0637\u0644\u0629 \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u062A\u062F\u0648\u064A\u0631"],
    ["Ecosystem Explorer", "\u0645\u0633\u062A\u0643\u0634\u0641\u0629 \u0627\u0644\u0646\u0638\u0645 \u0627\u0644\u0628\u064A\u0626\u064A\u0629"],
    ["Ocean Protector", "\u062D\u0627\u0645\u064A\u0629 \u0627\u0644\u0645\u062D\u064A\u0637"],
    ["Mountain Rescuer", "\u0645\u0646\u0642\u0630\u0629 \u0627\u0644\u062C\u0628\u0627\u0644"],
    ["Future City Planner", "\u0645\u062E\u0637\u0637\u0629 \u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0645\u0633\u062A\u0642\u0628\u0644"]
  ];
  const rewards = [
    ["Life in the mangroves", "\u0627\u0644\u062D\u064A\u0627\u0629 \u0628\u064A\u0646 \u0623\u0634\u062C\u0627\u0631 \u0627\u0644\u0642\u0631\u0645", "Less soil washes into the inlet. Clearer water lets more sunlight reach the seagrass that green turtles feed on.", "\u062A\u0642\u0644\u0651 \u0627\u0644\u062A\u0631\u0628\u0629 \u0627\u0644\u0645\u0646\u062C\u0631\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0642\u0646\u0627\u0629\u060C \u0641\u062A\u0632\u062F\u0627\u062F \u0627\u0644\u0645\u064A\u0627\u0647 \u0635\u0641\u0627\u0621\u064B \u0648\u064A\u0635\u0644 \u0645\u0632\u064A\u062F \u0645\u0646 \u0627\u0644\u0636\u0648\u0621 \u0625\u0644\u0649 \u0627\u0644\u0623\u0639\u0634\u0627\u0628 \u0627\u0644\u0628\u062D\u0631\u064A\u0629 \u0627\u0644\u062A\u064A \u062A\u062A\u063A\u0630\u0651\u0649 \u0639\u0644\u064A\u0647\u0627 \u0627\u0644\u0633\u0644\u0627\u062D\u0641 \u0627\u0644\u062E\u0636\u0631\u0627\u0621."],
    ["A smarter skyline", "\u0623\u0636\u0648\u0627\u0621 \u0623\u0630\u0643\u0649", "Empty offices go dark. Workspaces still in use stay lit, and the building uses less electricity.", "\u062A\u0646\u0637\u0641\u0626 \u0623\u0646\u0648\u0627\u0631 \u0627\u0644\u0645\u0643\u0627\u062A\u0628 \u0627\u0644\u062E\u0627\u0644\u064A\u0629 \u0648\u062A\u0628\u0642\u0649 \u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0645\u0634\u063A\u0648\u0644\u0629 \u0645\u0636\u0627\u0621\u0629\u060C \u0641\u064A\u0646\u062E\u0641\u0636 \u0627\u0633\u062A\u0647\u0644\u0627\u0643 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621."],
    ["From bottle to fabric", "\u0645\u0646 \u0632\u062C\u0627\u062C\u0629 \u0625\u0644\u0649 \u0642\u0645\u0627\u0634", "The clean plastic you sorted can become flakes, then yarn. A loom weaves that yarn into fabric.", "\u064A\u0645\u0643\u0646 \u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0628\u0644\u0627\u0633\u062A\u064A\u0643 \u0627\u0644\u0646\u0638\u064A\u0641 \u0627\u0644\u0630\u064A \u0641\u0631\u0632\u062A\u0650\u0647 \u0625\u0644\u0649 \u0631\u0642\u0627\u0626\u0642 \u062B\u0645 \u0625\u0644\u0649 \u062E\u064A\u0648\u0637 \u064A\u0646\u0633\u062C\u0647\u0627 \u0627\u0644\u0646\u0648\u0644 \u0644\u062A\u0635\u0628\u062D \u0642\u0645\u0627\u0634\u0627\u064B."],
    ["The valley blooms", "\u0627\u0644\u0648\u0627\u062F\u064A \u064A\u0632\u0647\u0631", "Native flowers provide nectar. As bees and butterflies move between blooms, they carry pollen that helps new seeds form.", "\u062A\u0648\u0641\u0651\u0631 \u0627\u0644\u0623\u0632\u0647\u0627\u0631 \u0627\u0644\u0645\u062D\u0644\u064A\u0629 \u0627\u0644\u0631\u062D\u064A\u0642. \u0648\u064A\u0646\u0642\u0644 \u0627\u0644\u0646\u062D\u0644 \u0648\u0627\u0644\u0641\u0631\u0627\u0634\u0627\u062A \u062D\u0628\u0648\u0628 \u0627\u0644\u0644\u0642\u0627\u062D \u0628\u064A\u0646 \u0627\u0644\u0623\u0632\u0647\u0627\u0631\u060C \u0641\u062A\u062A\u0643\u0648\u0651\u0646 \u0628\u0630\u0648\u0631 \u062C\u062F\u064A\u062F\u0629."],
    ["Life returns to the reef", "\u062A\u0639\u0648\u062F \u0627\u0644\u062D\u064A\u0627\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0639\u0627\u0628", "Over time, young oysters attach to firm surfaces. The spaces between shells shelter small fish.", "\u0645\u0639 \u0627\u0644\u0648\u0642\u062A\u060C \u064A\u0644\u062A\u0635\u0642 \u0627\u0644\u0645\u062D\u0627\u0631 \u0627\u0644\u0635\u063A\u064A\u0631 \u0628\u0627\u0644\u0623\u0633\u0637\u062D \u0627\u0644\u0635\u0644\u0628\u0629. \u0648\u062A\u062C\u062F \u0627\u0644\u0623\u0633\u0645\u0627\u0643 \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u0645\u0623\u0648\u0649 \u0628\u064A\u0646 \u0627\u0644\u0623\u0635\u062F\u0627\u0641."],
    ["Safe above the wadi", "\u0628\u0623\u0645\u0627\u0646 \u0641\u0648\u0642 \u0627\u0644\u0648\u0627\u062F\u064A", "Everyone reached high ground. The basin holds some runoff as the flood recedes. Wait for the official all-clear before returning.", "\u0648\u0635\u0644 \u0627\u0644\u062C\u0645\u064A\u0639 \u0625\u0644\u0649 \u0645\u0643\u0627\u0646 \u0645\u0631\u062A\u0641\u0639. \u064A\u062D\u062A\u062C\u0632 \u0627\u0644\u062D\u0648\u0636 \u062C\u0632\u0621\u0627\u064B \u0645\u0646 \u0645\u064A\u0627\u0647 \u0627\u0644\u0633\u064A\u0648\u0644. \u0627\u0646\u062A\u0638\u0631\u064A \u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u062C\u0647\u0627\u062A \u0627\u0644\u0645\u062E\u062A\u0635\u0629 \u0632\u0648\u0627\u0644 \u0627\u0644\u062E\u0637\u0631 \u0642\u0628\u0644 \u0627\u0644\u0639\u0648\u062F\u0629."],
    ["A city for tomorrow", "\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u063A\u062F", "Your neighbourhood fits its resource limits. Solar roofs generate electricity, and electric buses carry students to school.", "\u062D\u064A\u0651\u0643\u0650 \u064A\u0644\u062A\u0632\u0645 \u0628\u062D\u062F\u0648\u062F \u0627\u0644\u0645\u0648\u0627\u0631\u062F. \u062A\u0648\u0644\u0651\u062F \u0627\u0644\u0623\u0644\u0648\u0627\u062D \u0627\u0644\u0634\u0645\u0633\u064A\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621 \u0648\u062A\u0646\u0642\u0644 \u0627\u0644\u062D\u0627\u0641\u0644\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0627\u0644\u0637\u0644\u0628\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u0629."]
  ];
  function renderPassport() {
    const total = passportState.filter(Boolean).length;
    $("unlocked").hidden = total !== 7;
    $("watchFilm").textContent = t("Watch the grand finale", "\u0634\u0627\u0647\u062F\u064A \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u062E\u062A\u0627\u0645\u064A");
    $("claim").textContent = t("My certificate", "\u0634\u0647\u0627\u062F\u062A\u064A");
    $("passportBrand").textContent = t("Tomorrow\u2019s Earth", "\u0623\u0631\u0636 \u0627\u0644\u063A\u062F") + "  \xB7  " + fmt(total + " / 7") + t(" badges", " \u0634\u0627\u0631\u0627\u062A");
    const shelf = $("shelf");
    shelf.replaceChildren();
    reg.forEach((r, i) => {
      const b = document.createElement("button"), earned = passportState[i];
      b.classList.toggle("done", earned);
      b.style.setProperty("--delay", i * 53 + "ms");
      const action = earned ? t("See your impact", "\u0634\u0627\u0647\u062F\u064A \u0623\u062B\u0631 \u0642\u0631\u0627\u0631\u0627\u062A\u0643\u0650") : t("View mission", "\u0639\u0631\u0636 \u0627\u0644\u0645\u0647\u0645\u0629");
      let extra = "";
      if (i === 3 && !earned && localGames) {
        const mask = Number(read(i)) || 0;
        extra = " \xB7 " + fmt([1, 2, 4].filter((bit) => mask & bit).length + "/3");
      }
      b.innerHTML = '<span class="medallion"><img alt="" src="' + models[i] + '"><i aria-hidden="true">' + (earned ? "\u2713" : fmt("0" + (i + 1))) + "</i></span><strong>" + r[ar ? 1 : 0] + "</strong><span>" + t(...badges[i]) + "</span><small>" + action + extra + "</small>";
      b.setAttribute("aria-label", [r[ar ? 1 : 0], t(...badges[i]), earned ? t("Earned", "\u0645\u0643\u062A\u0633\u0628\u0629") : t("In progress", "\u0642\u064A\u062F \u0627\u0644\u0625\u0646\u062C\u0627\u0632"), action + extra].join(" \xB7 "));
      b.onclick = () => {
        $("collection").close();
        pick(i, true);
        if (earned) showHaven(i, false);
        else $("mission").scrollIntoView({ block: "nearest" });
      };
      shelf.append(b);
    });
    const tally = document.createElement("div");
    tally.className = "tally";
    tally.style.setProperty("--portion", total * 100 / 7 + "%");
    tally.innerHTML = '<strong dir="ltr">' + fmt(total + "/7") + "</strong><span>" + (total === 7 ? t("Journey complete", "\u0627\u0643\u062A\u0645\u0644\u062A \u0627\u0644\u0631\u062D\u0644\u0629") : t("Badges earned", "\u0627\u0644\u0634\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0643\u062A\u0633\u0628\u0629")) + "</span>";
    shelf.append(tally);
  }
  function openBook() {
    refreshBook();
    renderPassport();
    $("collection").showModal();
    $("collection").scrollTop = 0;
  }
  const landscapes = ["media/haven0.webp", "media/haven1.webp", "../sharjah-waste-warriors/rich/textile.webp", "../ajman-hidden-world/meadow.webp", "../umm-al-quwain-pearl/art/recovery.webp", "../ras-al-khaimah-before-the-flood/art/basin.webp", "../fujairah-2050/art/campus.webp"];
  const bank = "media/cumulus.webp";
  const guardian = "media/turtle.webp";
  const introLayer = $("prologue");
  const memory = $("memory");
  const introKey = "sevenEmirates:atlas:opening:v3";
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12H20M13 5L20 12L13 19"/></svg>';
  const replay = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4v6h6M5 10a8 8 0 1 1-.1 5"/></svg>';
  let projection;
  let seenOnce = false;
  let sceneId = -1;
  const isReview = () => !localGames;
  function introLabels() {
    $("mark").innerHTML = document.querySelector(".brand").innerHTML;
    $("mark").querySelector("b").removeAttribute("id");
    $("openingLang").textContent = t("\u0639\u0631\u0628\u064A", "English");
    $("openingLang").lang = ar ? "en" : "ar";
    $("trail").textContent = t("The UAE Eco Journey", "\u0631\u062D\u0644\u0629 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A \u0627\u0644\u0628\u064A\u0626\u064A\u0629");
    $("welcome").innerHTML = t("Seven Emirates.<br>Seven challenges.<br><em>One future.</em>", "\u0633\u0628\u0639 \u0625\u0645\u0627\u0631\u0627\u062A.<br>\u0633\u0628\u0639\u0629 \u062A\u062D\u062F\u0651\u064A\u0627\u062A.<br><em>\u0645\u0633\u062A\u0642\u0628\u0644 \u0648\u0627\u062D\u062F.</em>");
    $("purpose").textContent = t("Follow Noora across the UAE. Protect a mangrove, save energy in a tower and see how your choices change the map.", "\u0631\u0627\u0641\u0642\u064A \u0646\u0648\u0631\u0629 \u0639\u0628\u0631 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A. \u0627\u062D\u0645\u064A \u0623\u0634\u062C\u0627\u0631 \u0627\u0644\u0642\u0631\u0645\u060C \u0648\u0648\u0641\u0651\u0631\u064A \u0627\u0644\u0637\u0627\u0642\u0629 \u0641\u064A \u0623\u062D\u062F \u0627\u0644\u0623\u0628\u0631\u0627\u062C\u060C \u0648\u0634\u0627\u0647\u062F\u064A \u0643\u064A\u0641 \u062A\u062A\u063A\u064A\u0651\u0631 \u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0628\u0642\u0631\u0627\u0631\u0627\u062A\u0643\u0650.");
    labelWelcome();
    if (combined) invitationLabels();
    $("skip").innerHTML = t("Skip intro", "\u062A\u062E\u0637\u0651\u064A \u0627\u0644\u0645\u0642\u062F\u0651\u0645\u0629") + arrow;
  }
  function drawPrologue() {
    if (!introLayer.open) return;
    const w = introLayer.clientWidth, h = introLayer.clientHeight, stack = h >= w * 8 / 7;
    const z = stack ? Math.min(w * 0.89 / 502, h * 0.403 / 425) : Math.min(w * 0.545 / 502, h * 0.78 / 425);
    const x = w * (stack ? 0.5 : ar ? 0.32 : 0.68), y = h * (stack ? 0.3 : 0.51);
    const box = $("projection");
    box.style.width = 1080 * z + "px";
    box.style.height = 620 * z + "px";
    box.style.left = x - 540 * z + "px";
    box.style.top = y - 310 * z + "px";
    $("aerial").style.transformOrigin = x + "px " + y + "px";
  }
  function makeProjection() {
    if (projection) return;
    projection = $("projection");
    const land = $("terrain").cloneNode();
    land.removeAttribute("id");
    projection.append(land);
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "-540 -310 1080 620");
    for (let i = 0; i < 7; i++) {
      const path2 = document.createElementNS(NS, "path");
      path2.setAttribute("d", paths[i]);
      path2.setAttribute("fill-rule", "evenodd");
      path2.style.setProperty("--n", i);
      svg.append(path2);
    }
    projection.append(svg);
    for (let side of ["left", "right"]) {
      let wisps = new Image();
      wisps.src = bank;
      wisps.alt = "";
      wisps.className = "wisps " + side;
      $("aerial").append(wisps);
    }
    reg.forEach((r, i) => {
      const dot = document.createElement("div");
      dot.className = "capital";
      dot.style.cssText = "left:" + (r[7] + 540) / 10.8 + "%;top:" + (r[8] + 310) / 6.2 + "%;--n:" + i;
      projection.append(dot);
    });
    for (const [l, top, w, dx, dy, delay, flip, z] of [[-24, 4, 94, -40, 32, 0, 1, 0.83], [36, -27, 105, 47, -20, 0.06, -1, 0.82], [32, 19, 99, 54, 38, 0.08, 1, 0.92], [-24, -30, 95, -58, -23, 0.18, -1, 0.9], [-30, 28, 104, -48, 40, 0.21, 1, 0.9], [18, -3, 105, 80, -30, 0.02, -1, 0.99]]) {
      const img = new Image();
      img.src = bank;
      img.alt = "";
      img.style.cssText = "left:" + l + "%;top:" + top + "%;width:" + w + "%;--dx:" + dx + "vw;--dy:" + dy + "vh;--wait:" + delay + "s;--flip:" + flip + ";--alpha:" + z;
      $("mist").append(img);
    }
  }
  function openIntro() {
    makeProjection();
    introLabels();
    pauseScene();
    introLayer.showModal();
    drawPrologue();
    if (combined) startThread();
    introLayer.classList.add("rolling");
    introLayer.focus({ preventScroll: true });
  }
  function endIntro() {
    if (!introLayer.open) return;
    if (combined) {
      stopThread();
      clearAim();
    }
    seenOnce = true;
    try {
      localStorage.setItem(introKey, "seen");
    } catch (e) {
    }
    introLayer.classList.remove("rolling");
    introLayer.close();
    if (!reduce.matches) {
      $("atlas").animate([{ opacity: 0.35, transform: "scale(1.055)" }, { opacity: 1, transform: "none" }], { duration: 660, easing: "cubic-bezier(.18,.72,.22,1)" });
      buttons.forEach((b, i) => b.animate([{ opacity: 0, translate: "0 8px" }, { opacity: 1, translate: "0 0" }], { duration: 360, delay: 100 + i * 58, fill: "backwards", easing: "ease-out" }));
    }
    if (combined) handLabels();
    wake();
    syncHavens();
  }
  $("skip").onclick = $("startAtlas").onclick = endIntro;
  $("openingLang").onclick = () => {
    ar = !ar;
    language();
    introLabels();
    drawPrologue();
  };
  introLayer.oncancel = (e) => {
    e.preventDefault();
    endIntro();
  };
  $("again").onclick = () => {
    $("guide").close();
    openIntro();
  };
  observeSize(drawPrologue).observe(introLayer);
  function beginAtlas() {
    try {
      seenOnce = localStorage.getItem(introKey) === "seen";
    } catch (e) {
    }
    if (!seenOnce) openIntro();
    else wake();
  }
  const miniSurface = $("smallScene");
  function syncHavens() {
    $("again").innerHTML = replay + t("Replay opening", "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u0642\u062F\u0651\u0645\u0629");
    for (let i = 0; i < reg.length; i++) {
      const badge = buttons[i].querySelector(".mini");
      if (!badge) continue;
      if (!badge.querySelector(".restored")) {
        const living = document.createElement("span");
        living.className = "restored";
        if (i === 0) living.innerHTML = '<img alt="" src="' + guardian + '">';
        else if (i === 1) living.innerHTML = "<span></span><span></span><span></span>";
        else living.innerHTML = '<b class="token">' + icon(i) + "</b>";
        badge.append(living);
      }
    }
    const earned = passportState[sel], show = earned || isReview();
    $("feature").dataset.city = earned ? String(sel) : "";
    $("viewChange").hidden = !show;
    $("viewChange").innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4l12 8-12 8z"/></svg>' + (earned ? t("See your impact", "\u0634\u0627\u0647\u062F\u064A \u0623\u062B\u0631 \u0642\u0631\u0627\u0631\u0627\u062A\u0643\u0650") : t("Preview transformation", "\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u062A\u062D\u0648\u0651\u0644"));
    miniSurface.hidden = !earned;
    if (earned && $("photo").getAttribute("src") !== landscapes[sel]) $("photo").src = landscapes[sel];
    if (!earned && $("photo").getAttribute("src") !== photos[sel]) $("photo").src = photos[sel];
    if (!memory.open && !introLayer.open && !game && !$("finale").open && !$("diploma").open) {
      if (earned) animateHaven(sel, miniSurface, false);
      else pauseScene();
    }
  }
  $("viewChange").onclick = () => showHaven(sel, false);
  function showHaven(i, fresh) {
    if (!reg[i] || !isReview() && !passportState[i] || game || introLayer.open) return;
    sceneId = i;
    finalStep = fresh && complete();
    const earned = passportState[i];
    $("locationTag").innerHTML = icon(i) + reg[i][ar ? 1 : 0];
    $("accomplishment").textContent = earned ? (fresh ? "\u2713 " : "") + t(...badges[i]) : t("Transformation preview", "\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u062A\u062D\u0648\u0651\u0644");
    $("newTitle").textContent = t(...rewards[i].slice(0, 2));
    $("newLesson").textContent = t(...rewards[i].slice(2));
    $("scene").style.setProperty("--aim", aims[i] * 100 + "%");
    $("closeMemory").innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 5L19 19M19 5L5 19"/></svg>';
    label("closeMemory", t("Close", "\u0625\u063A\u0644\u0627\u0642"));
    $("continueTrip").innerHTML = (finalStep ? t("Grand finale", "\u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u062E\u062A\u0627\u0645\u064A") : t("Back to map", "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u062E\u0631\u064A\u0637\u0629")) + arrow;
    $("revisit").innerHTML = replay + t("Replay scene", "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u0634\u0647\u062F");
    $("revisit").hidden = reduce.matches;
    $("panorama").src = landscapes[i];
    memory.dataset.city = String(i);
    memory.showModal();
    memory.focus({ preventScroll: true });
    runHaven();
  }
  function runHaven() {
    playAmbience(sceneId);
    animateHaven(sceneId, $("life"), true);
    if (!reduce.matches) {
      $("scene").animate([{ opacity: 0.1 }, { opacity: 1 }], { duration: 650, easing: "ease-out" });
      $("consequence").animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 830, delay: 450, fill: "backwards", easing: "ease-out" });
    }
  }
  function leaveHaven() {
    if (!memory.open) return;
    stopAmbience();
    cancelEffects(memory);
    memory.close();
    pauseScene();
    syncHavens();
    wake();
    if (!reduce.matches) {
      buttons[sceneId].querySelector(".mini").animate([{ scale: 1 }, { scale: 1.24 }, { scale: 1 }], { duration: 950, easing: "ease-in-out" });
      $("atlas").animate([{ opacity: 0.44 }, { opacity: 1 }], { duration: 450 });
    }
    sceneId = -1;
  }
  $("continueTrip").onclick = () => {
    const watch2 = finalStep;
    leaveHaven();
    if (watch2) openFilm();
  };
  $("closeMemory").onclick = leaveHaven;
  $("revisit").onclick = runHaven;
  memory.oncancel = (e) => {
    e.preventDefault();
    leaveHaven();
  };
  const film = $("finale");
  const complete = () => passportState.length === 7 && passportState.every(Boolean);
  const filmScore = new Audio();
  filmScore.preload = "none";
  const shotTime = 4100;
  const fadeTime = 520;
  let finalStep = false;
  let filmIndex = -1;
  let filmStart = 0;
  let filmElapsed = 0;
  let filmRunning = false;
  let filmFrame = 0;
  let filmMuted = false;
  function filmControls() {
    $("filmPause").textContent = filmRunning ? t("Pause", "\u0625\u064A\u0642\u0627\u0641 \u0645\u0624\u0642\u062A") : t("Resume", "\u0645\u062A\u0627\u0628\u0639\u0629");
    $("filmPause").hidden = reduce.matches || filmIndex === 7;
    $("filmSound").textContent = filmMuted ? t("Sound off", "\u0627\u0644\u0635\u0648\u062A \u0645\u063A\u0644\u0642") : t("Sound on", "\u0627\u0644\u0635\u0648\u062A \u0645\u0641\u0639\u0651\u0644");
    $("filmSound").setAttribute("aria-pressed", String(!filmMuted));
    filmScore.muted = filmMuted;
  }
  function music() {
    if (filmMuted || !film.open || document.hidden) return;
    if (!filmScore.getAttribute("src")) filmScore.src = "../fujairah-2050/sound/skyline.mp3";
    filmScore.volume = 0.32;
    filmScore.play().catch(() => {
      if (film.open && filmScore.paused && filmRunning) {
        filmMuted = true;
        filmControls();
      }
    });
  }
  function buildLights() {
    if ($("litMap").children.length) return;
    makeProjection();
    const globe = projection.cloneNode(true);
    globe.id = "nation";
    globe.removeAttribute("style");
    $("litMap").append(globe);
    const pins = globe.querySelectorAll(".capital");
    pins.forEach((pin, i) => {
      pin.style.animationDelay = i * 0.14 + "s";
    });
  }
  function cutTo(i) {
    filmIndex = i;
    filmControls();
    const end = i === 7;
    film.classList.toggle("complete", end);
    $("filmAgain").hidden = !end || reduce.matches;
    $("getAward").textContent = end ? t("Get my certificate", "\u0627\u062D\u0635\u0644\u064A \u0639\u0644\u0649 \u0634\u0647\u0627\u062F\u062A\u0643\u0650") : t("Skip to certificate", "\u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0644 \u0625\u0644\u0649 \u0627\u0644\u0634\u0647\u0627\u062F\u0629");
    $("filmTimeline").children[i].classList.add("lit");
    if (end) {
      pauseScene();
      buildLights();
      $("filmWorld").hidden = true;
      $("filmPlace").textContent = t("Seven badges earned", "\u0633\u0628\u0639 \u0634\u0627\u0631\u0627\u062A \u0645\u0643\u062A\u0633\u0628\u0629");
      $("filmTitle").textContent = t("The UAE You Shaped", "\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u064A \u0635\u0646\u0639\u062A\u0650\u0647\u0627");
      $("filmText").textContent = t("From mangrove roots to mountain valleys, your choices helped protect all seven emirates.", "\u0645\u0646 \u062C\u0630\u0648\u0631 \u0627\u0644\u0642\u0631\u0645 \u0625\u0644\u0649 \u0623\u0648\u062F\u064A\u0629 \u0627\u0644\u062C\u0628\u0627\u0644\u060C \u0633\u0627\u0639\u062F\u062A \u0642\u0631\u0627\u0631\u0627\u062A\u0643\u0650 \u0641\u064A \u062D\u0645\u0627\u064A\u0629 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A \u0627\u0644\u0633\u0628\u0639.");
      filmRunning = false;
      filmControls();
      return;
    }
    $("filmWorld").hidden = false;
    film.dataset.city = i;
    $("filmWorld").style.setProperty("--aim", aims[i] * 100 + "%");
    $("filmImage").src = landscapes[i];
    $("filmPlace").textContent = fmt("0" + (i + 1) + " / 07") + "   \xB7   " + reg[i][ar ? 1 : 0];
    $("filmTitle").textContent = t(...rewards[i].slice(0, 2));
    $("filmText").textContent = t(...badges[i]);
    animateHaven(i, $("filmCanvas"), true);
    if (i < 6) {
      const next = new Image();
      next.src = landscapes[i + 1];
    }
  }
  function frameFilm(now) {
    if (!filmRunning) return;
    const elapsed = filmElapsed + Math.max(0, now - filmStart);
    const index = Math.min(7, Math.floor(elapsed / shotTime));
    if (index !== filmIndex) cutTo(index);
    const phase = elapsed % shotTime;
    const opacity = index === 7 ? 1 : Math.min(1, phase / fadeTime, (shotTime - phase) / fadeTime);
    $("filmWorld").style.opacity = opacity;
    $("filmCopy").style.opacity = Math.min(1, opacity * 1.75);
    if (index === 7) return;
    filmFrame = requestAnimationFrame(frameFilm);
  }
  function pauseFilm() {
    if (!filmRunning) return;
    filmRunning = false;
    filmElapsed += performance.now() - filmStart;
    cancelAnimationFrame(filmFrame);
    filmScore.pause();
    pauseScene();
    filmControls();
    $("filmWorld").style.opacity = $("filmCopy").style.opacity = 1;
  }
  function resumeFilm() {
    filmRunning = true;
    filmStart = performance.now();
    filmControls();
    music();
    if (filmIndex >= 0) animateHaven(filmIndex, $("filmCanvas"), true, filmElapsed % shotTime / 1e3);
    filmFrame = requestAnimationFrame(frameFilm);
  }
  function restartFilm() {
    cancelAnimationFrame(filmFrame);
    pauseScene();
    filmScore.pause();
    filmScore.currentTime = 0;
    filmElapsed = 0;
    filmIndex = -1;
    $("filmTimeline").innerHTML = "<i></i>".repeat(8);
    $("filmCopy").style.opacity = 1;
    if (reduce.matches) {
      cutTo(7);
      music();
    } else resumeFilm();
  }
  function openFilm() {
    if (!complete()) return;
    if ($("collection").open) $("collection").close();
    $("filmBrand").textContent = t("Tomorrow\u2019s Earth", "\u0623\u0631\u0636 \u0627\u0644\u063A\u062F");
    $("filmAgain").textContent = t("Replay", "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0639\u0631\u0636");
    label("filmExit", t("Back to map", "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u062E\u0631\u064A\u0637\u0629"));
    filmMuted = false;
    try {
      filmMuted = localStorage.getItem("sevenEmirates:atlas:filmMuted") === "1";
    } catch (e) {
    }
    film.showModal();
    restartFilm();
  }
  function closeFilm() {
    if (!film.open) return;
    filmRunning = false;
    cancelAnimationFrame(filmFrame);
    filmScore.pause();
    pauseScene();
    film.close();
    syncHavens();
    wake();
  }
  $("watchFilm").onclick = openFilm;
  $("filmPause").onclick = () => filmRunning ? pauseFilm() : resumeFilm();
  $("filmAgain").onclick = restartFilm;
  $("filmExit").onclick = closeFilm;
  film.oncancel = (e) => {
    e.preventDefault();
    closeFilm();
  };
  $("filmSound").onclick = () => {
    filmMuted = !filmMuted;
    filmControls();
    if (!filmMuted && (filmRunning || filmIndex === 7)) {
      if (filmScore.ended) filmScore.currentTime = 0;
      music();
    }
    try {
      localStorage.setItem("sevenEmirates:atlas:filmMuted", filmMuted ? "1" : "0");
    } catch (e) {
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && film.open) {
      pauseFilm();
      filmScore.pause();
    }
  });
  const award = $("diploma");
  const student = $("student");
  let awardArabic = false;
  let awardAssets = [];
  let awardVersion = 0;
  let awardCanvas;
  const wording = (en, arabic) => awardArabic ? arabic : en;
  function safeName() {
    return student.value.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g, "").trim();
  }
  function certificateText() {
    return [
      wording("TOMORROW\u2019S EARTH", "\u0623\u0631\u0636 \u0627\u0644\u063A\u062F"),
      wording("CERTIFICATE OF ACHIEVEMENT", "\u0634\u0647\u0627\u062F\u0629 \u0625\u0646\u062C\u0627\u0632"),
      wording("Guardian of Tomorrow\u2019s Earth", "\u062D\u0627\u0631\u0633 \u0623\u0631\u0636 \u0627\u0644\u063A\u062F"),
      safeName() || wording("Your name", "\u0627\u0633\u0645\u0643"),
      wording("Completed all seven environmental missions across the United Arab Emirates.", "\u0623\u062A\u0645\u0651 \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0647\u0645\u0627\u062A \u0627\u0644\u0628\u064A\u0626\u064A\u0629 \u0627\u0644\u0633\u0628\u0639 \u0641\u064A \u062F\u0648\u0644\u0629 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629."),
      (/* @__PURE__ */ new Date()).toLocaleDateString(awardArabic ? "ar-AE" : "en-GB", { year: "numeric", month: "long", day: "numeric" })
    ];
  }
  function drawCertificate() {
    if (!award.open) return;
    const lines = certificateText(), c = awardCanvas && context2d(awardCanvas);
    if (!c) {
      const view2 = $("awardPreview");
      view2.replaceChildren();
      for (const line2 of lines) {
        const p = document.createElement("p");
        p.textContent = line2;
        view2.append(p);
      }
      return;
    }
    const gold = "#b78436", ink = "#06353d";
    c.fillStyle = "#04242f";
    c.fillRect(0, 0, 2400, 1600);
    const paper2 = c.createLinearGradient(0, 0, 2400, 1600);
    paper2.addColorStop(0, "#fff2d2");
    paper2.addColorStop(0.5, "#fffbef");
    paper2.addColorStop(1, "#f7e6bd");
    c.fillStyle = paper2;
    c.fillRect(65, 65, 2270, 1470);
    for (const [gap, thick] of [[34, 4], [100, 5], [115, 1.8]]) {
      c.strokeStyle = gap === 34 ? "#f7d18f" : gold;
      c.lineWidth = thick;
      c.strokeRect(gap, gap, 2400 - gap * 2, 1600 - gap * 2);
    }
    for (const x of [112, 2288]) for (const y of [112, 1488]) {
      c.save();
      c.translate(x, y);
      c.scale(x < 1200 ? 1 : -1, y < 800 ? 1 : -1);
      c.strokeStyle = gold;
      c.lineWidth = 4;
      for (let i = 0; i < 3; i++) {
        c.beginPath();
        c.arc(0, 0, 72 + i * 14, 0, Math.PI / 2);
        c.stroke();
      }
      c.fillStyle = ink;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(59, 0);
      c.quadraticCurveTo(50, 50, 0, 59);
      c.fill();
      c.restore();
    }
    function line(str, y, size, font = "DM", color = ink, x = 1200, limit = 2010) {
      c.font = size + "px " + font + ",Arab,DM,sans-serif";
      c.fillStyle = color;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.direction = /[\u0600-\u06ff]/.test(str) ? "rtl" : "ltr";
      c.fillText(str, x, y, limit);
    }
    line(lines[0], 221, 52, "DM", ink);
    line(lines[1], 348, awardArabic ? 70 : 46, "DM", "#855819");
    line(lines[2], 505, awardArabic ? 145 : 134, "Peak");
    c.fillStyle = gold;
    c.fillRect(995, 630, 410, 4);
    line(lines[3], 765, 124, "DM", "#11675c", 1200, 1900);
    line(lines[4], 925, awardArabic ? 56 : 49);
    for (let i = 0; i < 7; i++) {
      const x = 1200 + (i - 3) * (awardArabic ? -278 : 278);
      c.beginPath();
      c.arc(x, 1140, 90, 0, 2 * Math.PI);
      c.fillStyle = "#0c3d43";
      c.fill();
      c.lineWidth = 6;
      c.strokeStyle = gold;
      c.stroke();
      const art = awardAssets[i];
      if (ready(art)) {
        const ratio2 = 153 / Math.max(art.naturalWidth, art.naturalHeight), w = ratio2 * art.naturalWidth, h = ratio2 * art.naturalHeight;
        c.drawImage(art, x - w / 2, 1140 - h / 2, w, h);
      } else line("\u2713", 1140, 78, "DM", "#fff0b6", x);
      line(reg[i][awardArabic ? 1 : 0], 1280, awardArabic ? 42 : 34, "DM", ink, x, 262);
    }
    line(lines[5], 1400, 45, "DM", "#79511e");
  }
  function translateAward() {
    award.lang = awardArabic ? "ar" : "en";
    award.dir = awardArabic ? "rtl" : "ltr";
    $("awardBrand").textContent = wording("Seven Emirates", "\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A \u0627\u0644\u0633\u0628\u0639");
    $("awardTitle").textContent = wording("Your certificate", "\u0634\u0647\u0627\u062F\u062A\u0643\u0650");
    $("nameLabel").textContent = wording("Name on certificate", "\u0627\u0644\u0627\u0633\u0645 \u0639\u0644\u0649 \u0627\u0644\u0634\u0647\u0627\u062F\u0629");
    $("awardLang").textContent = wording("\u0639\u0631\u0628\u064A", "English");
    $("privacy").textContent = wording("Your name stays on this device and clears when you close this window.", "\u064A\u0628\u0642\u0649 \u0627\u0644\u0627\u0633\u0645 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 \u0648\u064A\u064F\u0645\u0633\u062D \u0639\u0646\u062F \u0625\u063A\u0644\u0627\u0642 \u0647\u0630\u0647 \u0627\u0644\u0646\u0627\u0641\u0630\u0629.");
    $("saveAward").textContent = awardCanvas ? wording("Download PNG", "\u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0635\u0648\u0631\u0629") : wording("Print or save PDF", "\u0637\u0628\u0627\u0639\u0629 \u0623\u0648 \u062D\u0641\u0638 PDF");
    label("exitAward", wording("Close", "\u0625\u063A\u0644\u0627\u0642"));
    drawCertificate();
  }
  async function openAward() {
    if (!complete()) return;
    closeFilm();
    if ($("collection").open) $("collection").close();
    pauseScene();
    const version = ++awardVersion;
    awardArabic = ar;
    student.value = "";
    student.setCustomValidity("");
    const canvas = document.createElement("canvas");
    canvas.width = 2400;
    canvas.height = 1600;
    awardCanvas = context2d(canvas) ? canvas : null;
    $("awardPreview").replaceChildren();
    if (awardCanvas) $("awardPreview").append(canvas);
    award.showModal();
    translateAward();
    award.scrollTop = 0;
    awardAssets = models.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });
    $("saveAward").disabled = true;
    await Promise.allSettled([...awardAssets.map((i) => i.decode()), ...["DM", "Peak", "Arab"].map((f) => document.fonts.load("50px " + f))]);
    if (version === awardVersion) {
      drawCertificate();
      $("saveAward").disabled = false;
    }
  }
  function closeAward() {
    if (!award.open) return;
    awardVersion++;
    student.value = "";
    awardAssets = [];
    awardCanvas = null;
    $("awardPreview").replaceChildren();
    award.close();
    syncHavens();
    wake();
  }
  $("awardLang").onclick = () => {
    awardArabic = !awardArabic;
    translateAward();
  };
  $("claim").onclick = $("getAward").onclick = openAward;
  $("exitAward").onclick = closeAward;
  award.oncancel = (e) => {
    e.preventDefault();
    closeAward();
  };
  student.oninput = () => {
    student.setCustomValidity("");
    drawCertificate();
  };
  $("awardForm").onsubmit = (e) => {
    e.preventDefault();
    if (!complete()) return closeAward();
    if (!safeName()) {
      student.setCustomValidity(wording("Enter a name", "\u0623\u062F\u062E\u0644\u064A \u0627\u0644\u0627\u0633\u0645"));
      student.reportValidity();
      return;
    }
    drawCertificate();
    if (!awardCanvas) return window.print();
    const version = awardVersion;
    awardCanvas.toBlob((blob) => {
      if (version !== awardVersion) return;
      if (!blob) return window.print();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "Tomorrow-Earth-" + (awardArabic ? "AR" : "EN") + ".png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 3e4);
    }, "image/png");
  };
  window.addEventListener("pagehide", () => {
    if (award.open) closeAward();
  });
  const booth = $("expoSettings");
  const idle = $("idle");
  const expoKey = "sevenEmirates:atlas:expo:v1";
  const idleAfter = 12e4;
  const warningFor = 2e4;
  let exhibiting = false;
  let returning = false;
  let lastInput = Date.now();
  let warnedAt = 0;
  function fullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement;
  }
  function labelWelcome() {
    const resume = exhibiting && passportState.some(Boolean);
    $("startAtlas").innerHTML = (resume ? t("Continue journey", "\u062A\u0627\u0628\u0639\u064A \u0627\u0644\u0631\u062D\u0644\u0629") : t("Explore the map", "\u0627\u0633\u062A\u0643\u0634\u0641\u064A \u0627\u0644\u062E\u0631\u064A\u0637\u0629")) + arrow;
  }
  function updateExpo() {
    const mark = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18v13H3zM12 17v4m-5 0h10M8 8h8m-8 4h5"/></svg>';
    const name = t("Expo", "\u0627\u0644\u0645\u0639\u0631\u0636");
    for (const id of ["expo", "welcomeExpo"]) {
      const b = $(id);
      if (!b.firstChild) b.innerHTML = mark + "<span></span>";
      b.lastChild.textContent = name;
      b.setAttribute("aria-pressed", String(exhibiting));
      label(id, t("Expo settings", "\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u0639\u0631\u0636"));
    }
    $("expoKicker").textContent = t("Tomorrow\u2019s Earth", "\u0623\u0631\u0636 \u0627\u0644\u063A\u062F");
    $("expoTitle").textContent = t("Expo mode", "\u0648\u0636\u0639 \u0627\u0644\u0645\u0639\u0631\u0636");
    $("expoDetails").textContent = t("After two minutes without input, a 20-second warning appears. Returning to the welcome screen ends the current round and keeps earned badges.", "\u0628\u0639\u062F \u062F\u0642\u064A\u0642\u062A\u064A\u0646 \u0645\u0646 \u0639\u062F\u0645 \u0627\u0644\u0646\u0634\u0627\u0637 \u064A\u0638\u0647\u0631 \u062A\u0646\u0628\u064A\u0647 \u0644\u0645\u062F\u0629 \u0662\u0660 \u062B\u0627\u0646\u064A\u0629. \u062A\u0646\u062A\u0647\u064A \u0627\u0644\u062C\u0648\u0644\u0629 \u0639\u0646\u062F \u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0634\u0627\u0634\u0629 \u0627\u0644\u062A\u0631\u062D\u064A\u0628 \u0648\u062A\u0628\u0642\u0649 \u0627\u0644\u0634\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0643\u062A\u0633\u0628\u0629.");
    $("toggleExpo").textContent = exhibiting ? t("Turn off Expo mode", "\u0625\u064A\u0642\u0627\u0641 \u0648\u0636\u0639 \u0627\u0644\u0645\u0639\u0631\u0636") : t("Start Expo mode", "\u0628\u062F\u0621 \u0648\u0636\u0639 \u0627\u0644\u0645\u0639\u0631\u0636");
    $("fullscreen").textContent = fullscreenElement() ? t("Exit full screen", "\u0627\u0644\u062E\u0631\u0648\u062C \u0645\u0646 \u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629") : t("Full screen", "\u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629");
    $("newStudent").textContent = $("welcomeReset").textContent = t("New student", "\u0637\u0627\u0644\u0628 \u062C\u062F\u064A\u062F");
    $("welcomeReset").hidden = !exhibiting;
    if (introLayer.open) {
      labelWelcome();
      if (combined) invitationLabels();
    }
    $("resetTitle").textContent = t("Start a new passport?", "\u0628\u062F\u0621 \u062C\u0648\u0627\u0632 \u062C\u062F\u064A\u062F\u061F");
    $("resetInfo").textContent = t("This clears all seven mission scores, badges and partial awards on this browser. Download your certificate first. This cannot be undone.", "\u0633\u064A\u064F\u062D\u0630\u0641 \u062A\u0642\u062F\u0651\u0645 \u0627\u0644\u0645\u0647\u0645\u0627\u062A \u0627\u0644\u0633\u0628\u0639 \u0648\u0646\u062A\u0627\u0626\u062C\u0647\u0627 \u0648\u0634\u0627\u0631\u0627\u062A\u0647\u0627 \u0645\u0646 \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u0646\u0632\u0651\u0644\u064A \u0634\u0647\u0627\u062F\u062A\u0643 \u0623\u0648\u0644\u0627\u064B. \u0644\u0627 \u064A\u0645\u0643\u0646 \u0627\u0644\u062A\u0631\u0627\u062C\u0639 \u0639\u0646 \u0627\u0644\u062D\u0630\u0641.");
    $("cancelReset").textContent = t("Keep progress", "\u0627\u0644\u0627\u062D\u062A\u0641\u0627\u0638 \u0628\u0627\u0644\u062A\u0642\u062F\u0651\u0645");
    $("confirmReset").textContent = t("Clear progress and start", "\u0645\u0633\u062D \u0627\u0644\u062A\u0642\u062F\u0651\u0645 \u0648\u0627\u0644\u0628\u062F\u0621");
    label("exitSettings", t("Close", "\u0625\u063A\u0644\u0627\u0642"));
  }
  async function toggleFull() {
    const doc = document, root = doc.documentElement;
    try {
      if (fullscreenElement()) await (doc.exitFullscreen || doc.webkitExitFullscreen).call(doc);
      else await (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
      updateExpo();
    } catch (e) {
      $("expoNotice").textContent = t("Full screen is unavailable here. Expo mode still works in this window.", "\u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0647\u0646\u0627. \u064A\u0645\u0643\u0646\u0643 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0648\u0636\u0639 \u0627\u0644\u0645\u0639\u0631\u0636 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0646\u0627\u0641\u0630\u0629.");
    }
  }
  function noteActivity() {
    if (!idle.open) lastInput = Date.now();
  }
  function watchActivity(doc) {
    for (const name of ["pointerdown", "pointermove", "keydown", "touchstart", "wheel", "input"]) {
      doc.addEventListener(name, noteActivity, { capture: true, passive: true });
    }
  }
  function goHome(clear) {
    if (combined) {
      stopHands();
      closeChapter();
      stopThread();
    }
    returning = true;
    if (game) leaveMission();
    if (memory.open) leaveHaven();
    closeAward();
    closeFilm();
    stopAmbience();
    pauseScene();
    for (const d of document.querySelectorAll("dialog[open]")) d.close();
    if (clear) {
      cache = {};
      for (const key of keys) try {
        localStorage.removeItem(key);
      } catch (e) {
        available = false;
      }
    }
    pick(0, false);
    setView("all", true);
    window.scrollTo(0, 0);
    openIntro();
    returning = false;
    lastInput = Date.now();
  }
  function checkIdle() {
    var _a;
    if (!exhibiting || returning) return;
    const now = Date.now();
    if (idle.open) {
      const left = Math.ceil((warningFor - (now - warnedAt)) / 1e3);
      if (left <= 0) {
        goHome(false);
        return;
      }
      $("idleCount").textContent = fmt(String(left)) + t(" seconds", " \u062B\u0627\u0646\u064A\u0629");
      return;
    }
    if (introLayer.open && !booth.open && !$("resetCheck").open) return;
    if (now - lastInput < idleAfter) return;
    if (now - lastInput >= idleAfter + warningFor) {
      goHome(false);
      return;
    }
    if ($("finale").open && filmRunning) pauseFilm();
    if (fullscreenElement() === game && game) (_a = document.exitFullscreen) == null ? void 0 : _a.call(document).catch(() => {
    });
    warnedAt = now;
    $("idleTitle").textContent = t("Still playing?", "\u0647\u0644 \u0645\u0627 \u0632\u0644\u062A\u0650 \u062A\u0644\u0639\u0628\u064A\u0646\u061F");
    $("idleInfo").textContent = t("The welcome screen will return soon. Your earned badges will stay here.", "\u0633\u062A\u0639\u0648\u062F \u0634\u0627\u0634\u0629 \u0627\u0644\u062A\u0631\u062D\u064A\u0628 \u0642\u0631\u064A\u0628\u0627\u064B. \u0633\u062A\u0628\u0642\u0649 \u0634\u0627\u0631\u0627\u062A\u0643\u0650 \u0627\u0644\u0645\u0643\u062A\u0633\u0628\u0629 \u0645\u062D\u0641\u0648\u0638\u0629.");
    $("stay").textContent = t("Keep playing", "\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0644\u0639\u0628");
    $("returnNow").textContent = t("Return now", "\u0627\u0644\u0639\u0648\u062F\u0629 \u0627\u0644\u0622\u0646");
    idle.showModal();
    checkIdle();
  }
  function initExpo() {
    try {
      exhibiting = localStorage.getItem(expoKey) === "on";
    } catch (e) {
    }
    updateExpo();
    watchActivity(document);
    $("expo").onclick = $("welcomeExpo").onclick = () => {
      $("expoNotice").textContent = "";
      updateExpo();
      booth.showModal();
    };
    $("fullscreen").onclick = toggleFull;
    $("exitSettings").onclick = () => booth.close();
    $("toggleExpo").onclick = async () => {
      exhibiting = !exhibiting;
      lastInput = Date.now();
      try {
        localStorage.setItem(expoKey, exhibiting ? "on" : "off");
      } catch (e) {
      }
      $("expoNotice").textContent = "";
      updateExpo();
      if (!!fullscreenElement() !== exhibiting) await toggleFull();
      if (!$("expoNotice").textContent) booth.close();
    };
    $("newStudent").onclick = $("welcomeReset").onclick = () => $("resetCheck").showModal();
    $("cancelReset").onclick = () => $("resetCheck").close();
    $("confirmReset").onclick = () => goHome(true);
    $("stay").onclick = () => {
      idle.close();
      noteActivity();
    };
    idle.oncancel = (e) => {
      e.preventDefault();
      $("stay").click();
    };
    $("returnNow").onclick = () => goHome(false);
    document.addEventListener("fullscreenchange", updateExpo);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) checkIdle();
    });
    setInterval(checkIdle, 1e3);
  }
  const chapterMedia = [["/book/abu-dhabi.mp4", "/book/abu-dhabi-rest.webp"], ["/book/dubai.mp4", "/book/dubai-rest.webp"], ["/book/sharjah.mp4", "/book/sharjah-rest.webp"], ["/book/ajman.mp4", "/book/ajman-rest.webp"], ["/book/umm-al-quwain.mp4", "/book/umm-al-quwain-rest.webp"], ["/book/ras-al-khaimah.mp4", "/book/ras-al-khaimah-rest.webp"], ["/book/fujairah.mp4", "/book/fujairah-rest.webp"]];
  const chapterStories = [
    [79, 84, "What\u2019s polluting the mangrove channels?", "\u0645\u0627 \u0627\u0644\u0630\u064A \u064A\u0644\u0648\u0651\u062B \u0642\u0646\u0648\u0627\u062A \u0627\u0644\u0642\u0631\u0645\u061F"],
    [25, 78, "Why is a Dubai office using so much power?", "\u0644\u0645\u0627\u0630\u0627 \u064A\u0633\u062A\u0647\u0644\u0643 \u0623\u062D\u062F \u0645\u0643\u0627\u062A\u0628 \u062F\u0628\u064A \u0643\u0644 \u0647\u0630\u0647 \u0627\u0644\u0637\u0627\u0642\u0629\u061F"],
    [72, 84, "Can yesterday\u2019s waste become something new?", "\u0647\u0644 \u064A\u0645\u0643\u0646 \u062A\u062D\u0648\u064A\u0644 \u0646\u0641\u0627\u064A\u0627\u062A \u0627\u0644\u0623\u0645\u0633 \u0625\u0644\u0649 \u0634\u064A\u0621 \u062C\u062F\u064A\u062F\u061F"],
    [77, 70, "What happens when the mountain flowers disappear?", "\u0645\u0627\u0630\u0627 \u064A\u062D\u062F\u062B \u0639\u0646\u062F\u0645\u0627 \u062A\u062E\u062A\u0641\u064A \u0632\u0647\u0648\u0631 \u0627\u0644\u062C\u0628\u0644\u061F"],
    [70, 56, "Can you bring a silent oyster bed back to life?", "\u0647\u0644 \u064A\u0645\u0643\u0646\u0643 \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u062D\u064A\u0627\u0629 \u0625\u0644\u0649 \u0645\u063A\u0627\u0635 \u0627\u0644\u0644\u0624\u0644\u0624\u061F"],
    [37, 79, "Can you reach the campers before the flood?", "\u0647\u0644 \u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u0645\u062E\u064A\u0651\u0645\u064A\u0646 \u0642\u0628\u0644 \u0627\u0644\u0633\u064A\u0644\u061F"],
    [68, 81, "Can a growing city protect its coast and save water?", "\u0647\u0644 \u064A\u0645\u0643\u0646 \u0644\u0645\u062F\u064A\u0646\u0629 \u062A\u0646\u0645\u0648 \u0623\u0646 \u062A\u062D\u0645\u064A \u0633\u0627\u062D\u0644\u0647\u0627 \u0648\u062A\u0648\u0641\u0651\u0631 \u0627\u0644\u0645\u064A\u0627\u0647\u061F"]
  ];
  const paper = $("paper");
  const clip = $("paperFilm");
  let showTimer;
  let endTimer;
  let revealTimer;
  let targetButton;
  let chapterRun = 0;
  function visit(i, user) {
    pick(i, user);
    if (combined) openChapter();
  }
  function openChapter() {
    if (game || paper.open || document.querySelector("dialog[open]")) return;
    const run = ++chapterRun;
    pauseScene();
    const [x, y, en, arabic] = chapterStories[sel], [movie, still] = chapterMedia[sel];
    const pin = buttons[sel].getBoundingClientRect();
    const origin = pin.width ? pin.left + pin.width / 2 + "px " + (pin.top + pin.height / 2) + "px" : "50% 50%";
    clearAim();
    zoomGap = 0;
    $("paperIndex").textContent = t("Chapter ", "\u0627\u0644\u0641\u0635\u0644 ") + fmt("0" + (sel + 1) + " / 07");
    $("paperName").textContent = reg[sel][ar ? 1 : 0];
    $("paperQuestion").textContent = t(en, arabic);
    $("paperSkip").textContent = t("Skip to mission", "\u062A\u062E\u0637\u0651\u064A \u0625\u0644\u0649 \u0627\u0644\u0645\u0647\u0645\u0629");
    $("paperBack").textContent = t("Back to map", "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u062E\u0631\u064A\u0637\u0629");
    $("paperStill").src = still;
    const seal = $("paperSeal");
    seal.style.left = x + "%";
    seal.style.top = y + "%";
    seal.querySelector("span").textContent = t("Enter mission", "\u0627\u0628\u062F\u0626\u064A \u0627\u0644\u0645\u0647\u0645\u0629");
    seal.setAttribute("aria-label", t("Enter mission", "\u0627\u0628\u062F\u0626\u064A \u0627\u0644\u0645\u0647\u0645\u0629") + " \xB7 " + reg[sel][ar ? 3 : 2]);
    seal.hidden = true;
    paper.showModal();
    const reveal = () => {
      if (!paper.open || !seal.hidden) return;
      clearTimeout(revealTimer);
      seal.hidden = false;
      paper.classList.add("read");
      $("paperSkip").hidden = true;
      if (document.activeElement !== $("paperBack")) seal.focus({ preventScroll: true });
    };
    $("paperSkip").hidden = false;
    $("paperSkip").focus({ preventScroll: true });
    if (reduce.matches) {
      reveal();
      return;
    }
    paper.animate([{ clipPath: "circle(0 at " + origin + ")" }, { clipPath: "circle(150vmax at " + origin + ")" }], { duration: 840, easing: "cubic-bezier(.55,.08,.28,1)" });
    const fallback = () => {
      clip.pause();
      clip.hidden = true;
      reveal();
    };
    clip.hidden = false;
    clip.muted = true;
    clip.poster = still;
    clip.onended = reveal;
    clip.onerror = fallback;
    clip.src = movie;
    clip.playbackRate = 0.65;
    revealTimer = setTimeout(fallback, 5300);
    showTimer = setTimeout(() => clip.play().catch(() => {
      if (run === chapterRun && paper.open) fallback();
    }), 390);
  }
  function closeChapter() {
    clearTimeout(revealTimer);
    clearTimeout(showTimer);
    clip.onended = clip.onerror = null;
    if (!paper.open) return;
    paper.close();
    paper.classList.remove("read");
    cancelEffects(paper);
    clip.pause();
    clip.hidden = true;
    clip.removeAttribute("src");
    clip.load();
    $("paperSkip").hidden = false;
  }
  function enterStory(e) {
    if (!paper.open) return;
    e.preventDefault();
    const rect = $("paperSeal").getBoundingClientRect();
    closeChapter();
    launch(e, true);
    if (!reduce.matches) {
      const at = rect.width ? rect.left + rect.width / 2 + "px " + (rect.top + rect.height / 2) + "px" : "50% 50%";
      $("journey").animate([{ transform: "scale(1.16)", transformOrigin: at, filter: "brightness(1.6)" }, { transform: "none", transformOrigin: at, filter: "brightness(1)" }], { duration: 900, easing: "ease-out" });
    }
  }
  function portalLabels() {
    $("intro").textContent = t("Choose an emirate to open its story.", "\u0627\u062E\u062A\u0627\u0631\u064A \u0625\u0645\u0627\u0631\u0629 \u0644\u0641\u062A\u062D \u0642\u0635\u0651\u062A\u0647\u0627.");
    $("play").querySelector("span").textContent = t("Open chapter", "\u0627\u0641\u062A\u062D\u064A \u0627\u0644\u0641\u0635\u0644");
    $("heritage").querySelector("span").textContent = t("Full book", "\u0627\u0644\u0643\u062A\u0627\u0628 \u0627\u0644\u0643\u0627\u0645\u0644");
    label("heritage", t("Explore UAE heritage in the full book", "\u0627\u0633\u062A\u0643\u0634\u0641\u064A \u062A\u0631\u0627\u062B \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A \u0641\u064A \u0627\u0644\u0643\u062A\u0627\u0628 \u0627\u0644\u0643\u0627\u0645\u0644"));
    $("guideText").textContent = t("Select an emirate to open the pop-up book. Follow its compass to play. With the camera on, point and pinch to choose, or spread two hands to zoom. Use 1\u20137 to browse, then open a chapter.", "\u0627\u062E\u062A\u0627\u0631\u064A \u0625\u0645\u0627\u0631\u0629 \u0644\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u062C\u0633\u0651\u0645\u060C \u062B\u0645 \u0627\u062A\u0628\u0639\u064A \u0627\u0644\u0628\u0648\u0635\u0644\u0629 \u0644\u0628\u062F\u0621 \u0627\u0644\u0645\u0647\u0645\u0629. \u0645\u0639 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627\u060C \u0623\u0634\u064A\u0631\u064A \u062B\u0645 \u0636\u0645\u0651\u064A \u0627\u0644\u0625\u0628\u0647\u0627\u0645 \u0648\u0627\u0644\u0633\u0628\u0627\u0628\u0629 \u0644\u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0623\u0648 \u0628\u0627\u0639\u062F\u064A \u0628\u064A\u0646 \u064A\u062F\u064A\u0643 \u0644\u0644\u062A\u0643\u0628\u064A\u0631. \u0627\u0633\u062A\u062E\u062F\u0645\u064A \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0661\u2013\u0667 \u0644\u062A\u0635\u0641\u0651\u062D \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A.");
    handLabels();
  }
  function invitationLabels() {
    $("welcome").innerHTML = t("Seven Emirates.<br><em>One future.</em>", "\u0633\u0628\u0639 \u0625\u0645\u0627\u0631\u0627\u062A.<br><em>\u0645\u0633\u062A\u0642\u0628\u0644 \u0648\u0627\u062D\u062F.</em>");
    $("purpose").textContent = t("Light up the UAE. Choose an emirate, open its story and take on a mission to protect it.", "\u0623\u0636\u064A\u0626\u064A \u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A. \u0627\u062E\u062A\u0627\u0631\u064A \u0625\u0645\u0627\u0631\u0629 \u0648\u0627\u0641\u062A\u062D\u064A \u0642\u0635\u0651\u062A\u0647\u0627 \u0648\u0627\u0646\u0637\u0644\u0642\u064A \u0641\u064A \u0645\u0647\u0645\u0629 \u0644\u062D\u0645\u0627\u064A\u062A\u0647\u0627.");
    $("startAtlas").innerHTML = t("Light up the map", "\u0623\u0636\u064A\u0626\u064A \u0627\u0644\u062E\u0631\u064A\u0637\u0629") + arrow;
    handLabels();
  }
  function initPortal() {
    document.body.classList.add("combined");
    $("mapHands").hidden = $("openingHands").hidden = false;
    $("heritage").hidden = !localGames;
    $("heritage").onclick = () => {
      stopHands();
      window.top.location.href = "/eco-journey?heritage=1";
    };
    $("paperSeal").onclick = $("paperSkip").onclick = enterStory;
    $("paperBack").onclick = () => {
      closeChapter();
      syncHavens();
      buttons[sel].focus({ preventScroll: true });
    };
    paper.oncancel = (e) => {
      e.preventDefault();
      $("paperBack").click();
    };
    $("startAtlas").onclick = ignite;
    $("openingHands").onclick = $("mapHands").onclick = toggleHands;
    window.addEventListener("pagehide", stopHands);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopHands();
    });
  }
  let threadFrame = 0;
  let litAt = 0;
  let tips = null;
  let spreadStart = null;
  let grabTime = 0;
  let zoomGap = 0;
  function startThread() {
    stopThread();
    const canvas = $("thread"), c = context2d(canvas);
    if (!c || reduce.matches) return;
    canvas.hidden = false;
    const dust = Array.from({ length: 115 }, (_, i) => [Math.sin(i * 423.1) * 0.49 + 0.5, Math.cos(i * 42.67) * 0.48 + 0.5, (i % 11 + 3) / 10]);
    let last = 0;
    function draw2(now) {
      if (!introLayer.open) return;
      threadFrame = requestAnimationFrame(draw2);
      if (now - last < 30) return;
      last = now;
      const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio, 1.5);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      c.clearRect(0, 0, w, h);
      const box = $("projection").getBoundingClientRect(), sx = box.width / 1080, mx = box.left + box.width / 2, my = box.top + box.height / 2;
      const time = now / 1e3, age = litAt ? now - litAt : 0;
      c.globalCompositeOperation = "lighter";
      function spark(x, y, r, a2) {
        const g = c.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, "#fff9d4");
        g.addColorStop(0.11, "#ffcf73");
        g.addColorStop(0.4, "#ff932c48");
        g.addColorStop(1, "#fe772000");
        c.globalAlpha = a2;
        c.fillStyle = g;
        c.fillRect(x - r, y - r, 2 * r, 2 * r);
      }
      for (const [x, y, r] of dust) {
        c.globalAlpha = 0.22 + 0.21 * Math.cos(2 * time + x * 50);
        c.fillStyle = "#ffdf95";
        c.beginPath();
        c.arc(x * w + 9 * Math.cos(time * r), ((y * h - time * r * 5) % h + h) % h, r, 0, 7);
        c.fill();
      }
      const half = sx * (142 + Math.sin(time * 1.9) * 13 + Math.min(age * 0.16, 77));
      const [a, b] = tips || [{ x: mx - half, y: my + sx * 100 }, { x: mx + half, y: my - sx * 89 }];
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      function strand(start2, finish, rise, progress, opacity, phase) {
        const dx = finish.x - start2.x, dy = finish.y - start2.y;
        function point(u, v = 0) {
          const lift = Math.sin(Math.PI * u);
          return [start2.x + dx * u + v * lift, start2.y + dy * u + lift * (rise + v + 4 * Math.cos(time * 2 + u * 9 + phase))];
        }
        for (let j = 0; j < 4; j++) {
          c.beginPath();
          for (let n = 0; n <= 52; n++) {
            const u = n * progress / 52;
            c.lineTo(...point(u, j < 2 ? 0 : Math.sin(phase + j * 3 + u * 8 + time * 2) * 8));
          }
          c.globalAlpha = opacity * [0.14, 0.92, 0.46, 0.35][j];
          c.lineWidth = [7, 1.55, 0.8, 0.65][j];
          c.strokeStyle = j === 1 ? "#fff0ab" : "#ffa337";
          c.stroke();
        }
        for (let j = 0; j < 55; j++) {
          const u = (time * 0.17 + j * 0.618) % 1;
          if (u > progress) continue;
          const [x, y] = point(u, Math.cos(83 * j + time) * (3 + j % 17));
          c.globalAlpha = opacity * (0.54 + 0.42 * Math.sin(time * 3 + j));
          c.fillStyle = "#ffd26f";
          c.fillRect(x, y, j % 3 === 0 ? 2 : 1, 1.5);
        }
        spark(...point(progress), 22, opacity);
      }
      if (age < 1300) {
        const alpha = clamp((1300 - age) / 900, 0, 1);
        strand(a, b, tips ? 5 : -13, 1, alpha, 0);
        spark(a.x, a.y, 38, alpha);
        spark(b.x, b.y, 38, alpha);
        if (tips && !age) {
          c.globalAlpha = 0.9;
          c.strokeStyle = spreadStart === null ? "#ffcb74" : "#6affe2";
          c.lineWidth = 2;
          for (const tip of tips) {
            c.beginPath();
            c.arc(tip.x, tip.y, spreadStart === null ? 19 : 12, 0, Math.PI * 2);
            c.stroke();
          }
        }
      }
      if (age > 0) {
        reg.forEach((r, i) => {
          const p = (age - 140 * i) / 950;
          if (p < 0 || p > 2.7) return;
          const end = { x: mx + r[7] * sx, y: my + r[8] * sx };
          const alpha = clamp(2.7 - p, 0, 1);
          strand(mid, end, (i - 3) * sx * 52, 1 - Math.pow(1 - Math.min(p, 1), 2), alpha, i);
          if (p >= 1) spark(end.x, end.y, 54, alpha * 0.64);
        });
        spark(mid.x, mid.y, Math.min(age * 0.4, 170), clamp(1 - age / 1450, 0, 1));
      }
      c.globalAlpha = 1;
    }
    threadFrame = requestAnimationFrame(draw2);
  }
  function stopThread() {
    clearTimeout(lostPairTimer);
    lostPairTimer = void 0;
    handCue = "raise";
    cancelAnimationFrame(threadFrame);
    clearTimeout(endTimer);
    litAt = 0;
    tips = null;
    spreadStart = null;
    grabTime = 0;
    zoomGap = 0;
    $("thread").hidden = true;
    introLayer.classList.remove("lit");
    $("startAtlas").disabled = false;
  }
  function ignite() {
    if (!introLayer.open || litAt) return;
    waitForRelease = !!tips;
    clearTimeout(lostPairTimer);
    lostPairTimer = void 0;
    if (reduce.matches || $("thread").hidden) {
      endIntro();
      return;
    }
    litAt = performance.now();
    introLayer.classList.add("lit");
    $("startAtlas").disabled = true;
    endTimer = setTimeout(endIntro, 3550);
  }
  let runtime = null;
  let handState = "off";
  let handGeneration = 0;
  let noticeTimer;
  const handIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v8l2-2a1.8 1.8 0 0 1 3 2l-5 7q-1 2-4 2H9q-4 0-4-5Z"/></svg>';
  let handCue = "raise";
  let lostPairTimer;
  let waitForRelease = false;
  function coach(cue, force = false) {
    if (!force && cue === handCue) return;
    handCue = cue;
    const steps = {
      raise: ["Raise both hands in front of the camera.", "\u0627\u0631\u0641\u0639\u064A \u064A\u062F\u064A\u0643 \u0623\u0645\u0627\u0645 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627."],
      one: ["One hand in view. Raise your other hand too.", "\u062A\u0638\u0647\u0631 \u064A\u062F \u0648\u0627\u062D\u062F\u0629. \u0627\u0631\u0641\u0639\u064A \u0627\u0644\u064A\u062F \u0627\u0644\u0623\u062E\u0631\u0649 \u0623\u064A\u0636\u064B\u0627."],
      pinch: ["Both hands in view. Touch each thumb to its index finger.", "\u062A\u0638\u0647\u0631 \u0627\u0644\u064A\u062F\u0627\u0646. \u0636\u0645\u0651\u064A \u0627\u0644\u0625\u0628\u0647\u0627\u0645 \u0648\u0627\u0644\u0633\u0628\u0627\u0628\u0629 \u0641\u064A \u0643\u0644 \u064A\u062F."],
      nearer: ["Bring your hands closer together, then pinch.", "\u0642\u0631\u0651\u0628\u064A \u064A\u062F\u064A\u0643 \u0645\u0646 \u0628\u0639\u0636\u0647\u0645\u0627 \u062B\u0645 \u0636\u0645\u0651\u064A \u0627\u0644\u0625\u0628\u0647\u0627\u0645 \u0648\u0627\u0644\u0633\u0628\u0627\u0628\u0629 \u0641\u064A \u0643\u0644 \u064A\u062F."],
      pull: ["You\u2019ve caught the light! Pull your hands apart.", "\u0623\u0645\u0633\u0643\u062A\u0650 \u0628\u0627\u0644\u0636\u0648\u0621! \u0628\u0627\u0639\u062F\u064A \u0628\u064A\u0646 \u064A\u062F\u064A\u0643."]
    };
    $("handHint").textContent = t(...steps[cue]);
    $("handCoach").dataset.cue = cue;
  }
  function handLabels() {
    const active = handState === "active", waiting = ["loading", "permission"].includes(handState);
    const name = active ? t("Stop camera", "\u0623\u0648\u0642\u0641\u064A \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627") : waiting ? t("Cancel", "\u0625\u0644\u063A\u0627\u0621") : t("Use hands", "\u0627\u0633\u062A\u062E\u062F\u0645\u064A \u064A\u062F\u064A\u0643");
    for (const id of ["openingHands", "mapHands"]) {
      const b = $(id);
      b.innerHTML = handIcon + "<span>" + name + "</span>";
      b.setAttribute("aria-pressed", String(active));
      label(id, active ? name : waiting ? name : t("Use hand gestures with camera", "\u0627\u0633\u062A\u062E\u062F\u0645\u064A \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627 \u0644\u0644\u062A\u062D\u0643\u0651\u0645 \u0628\u0627\u0644\u0625\u064A\u0645\u0627\u0621\u0627\u062A"));
    }
    const hint = handState === "error" ? t("Camera unavailable. You can still tap to play.", "\u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629. \u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0628\u0627\u0644\u0644\u0645\u0633.") : waiting ? t("Preparing camera\u2026 Allow access when asked.", "\u062C\u0627\u0631\u064D \u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627\u2026 \u0627\u0633\u0645\u062D\u064A \u0628\u0627\u0644\u0648\u0635\u0648\u0644 \u0639\u0646\u062F \u0627\u0644\u0637\u0644\u0628.") : t("Optional camera \xB7 Hand tracking stays on this device.", "\u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627 \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0629 \xB7 \u062A\u062A\u0645 \u0645\u0639\u0627\u0644\u062C\u0629 \u0627\u0644\u062D\u0631\u0643\u0627\u062A \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632 \u0641\u0642\u0637.");
    $("handCoach").hidden = !active;
    if (!active) {
      clearTimeout(lostPairTimer);
      lostPairTimer = void 0;
      handCue = "raise";
      waitForRelease = false;
    }
    if (active) coach(handCue, true);
    else $("handHint").textContent = hint;
    const status = $("handStatus");
    clearTimeout(noticeTimer);
    status.hidden = handState === "off" || introLayer.open;
    status.textContent = active ? t("Point and pinch to choose \xB7 Spread hands to zoom", "\u0623\u0634\u064A\u0631\u064A \u0648\u0627\u0636\u063A\u0637\u064A \u0644\u0644\u0627\u062E\u062A\u064A\u0627\u0631 \xB7 \u0628\u0627\u0639\u062F\u064A \u0628\u064A\u0646 \u064A\u062F\u064A\u0643 \u0644\u0644\u062A\u0643\u0628\u064A\u0631") : hint;
    if (!waiting) noticeTimer = setTimeout(() => status.hidden = true, 4200);
  }
  function clearAim() {
    $("finger").hidden = true;
    targetButton == null ? void 0 : targetButton.classList.remove("aim");
    targetButton = null;
    if (hover !== -1) {
      hover = -1;
      tint();
    }
  }
  function stopHands() {
    handGeneration++;
    runtime == null ? void 0 : runtime.stop();
    runtime = null;
    handState = "off";
    tips = null;
    spreadStart = null;
    grabTime = 0;
    zoomGap = 0;
    clearAim();
    handLabels();
  }
  async function toggleHands() {
    if (runtime || handState === "loading") {
      stopHands();
      return;
    }
    const id = ++handGeneration;
    handState = "loading";
    handLabels();
    try {
      const { camera } = await import("./hands-v1.js");
      if (id !== handGeneration) return;
      runtime = camera(onHands, (state) => {
        if (id !== handGeneration) return;
        handState = state;
        if (state === "off" || state === "error") {
          runtime = null;
          clearAim();
          tips = null;
          spreadStart = null;
          zoomGap = 0;
        }
        handLabels();
      });
      await runtime.start($("handInput"));
    } catch (e) {
      if (id === handGeneration) {
        stopHands();
        handState = "error";
        handLabels();
      }
    }
  }
  function onHands(action) {
    if (handState !== "active" || game) return;
    const opening = introLayer.open, modal = document.querySelector("dialog[open]:not(#prologue):not(#paper)");
    if (modal || litAt) {
      clearAim();
      zoomGap = 0;
      spreadStart = null;
      grabTime = 0;
      if (litAt && action.type !== "pair") waitForRelease = false;
      return;
    }
    if (waitForRelease) {
      if (action.type === "pair") return;
      waitForRelease = false;
    }
    if (action.type === "pair") {
      clearTimeout(lostPairTimer);
      lostPairTimer = void 0;
      clearAim();
      const [a, b] = action.points, gap = Math.hypot(a.x - b.x, a.y - b.y);
      if (opening) {
        tips = action.points;
        noteActivity();
        if (spreadStart !== null) {
          if (gap > spreadStart + innerWidth * 0.16) ignite();
        } else if (gap > innerWidth * 0.72) {
          grabTime = 0;
          coach("nearer");
        } else {
          coach("pinch");
          if (!action.held) grabTime = 0;
          else if (!grabTime) grabTime = performance.now();
          else if (performance.now() - grabTime > 100) {
            spreadStart = gap;
            coach("pull");
          }
        }
      } else if (!paper.open && gap > innerWidth * 0.1) {
        if (zoomGap && Math.abs(gap - zoomGap) > innerWidth * 0.018) {
          const r = $("map").getBoundingClientRect();
          magnify(clamp(gap / zoomGap, 0.82, 1.22), (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
          noteActivity();
        } else if (zoomGap) return;
        zoomGap = gap;
      } else zoomGap = 0;
      return;
    }
    if (opening) {
      const cue = action.type === "point" || action.visible ? "one" : "raise";
      if (tips) {
        if (!lostPairTimer) lostPairTimer = setTimeout(() => {
          lostPairTimer = void 0;
          tips = null;
          spreadStart = null;
          grabTime = 0;
          if (introLayer.open && !litAt && handState === "active") coach(cue);
        }, 250);
        clearAim();
        return;
      }
      coach(cue);
    }
    tips = null;
    zoomGap = 0;
    spreadStart = null;
    grabTime = 0;
    if (action.type !== "point") {
      clearAim();
      return;
    }
    const { x, y } = action.point, finger = $("finger");
    const layer = opening ? introLayer : paper.open ? paper : document.body;
    if (finger.parentElement !== layer) layer.append(finger);
    finger.hidden = false;
    finger.style.left = x + "px";
    finger.style.top = y + "px";
    const el = document.elementFromPoint(x, y);
    let button = el == null ? void 0 : el.closest("button,#play");
    if (!button && !opening && (paper.open || (el == null ? void 0 : el.closest("#map")))) {
      let closest = paper.open ? 22 : 11;
      for (const candidate of paper.open ? [$("paperSeal")] : buttons) {
        if (candidate.hidden) continue;
        const r = candidate.getBoundingClientRect();
        const distance = Math.hypot(x - clamp(x, r.left, r.right), y - clamp(y, r.top, r.bottom));
        if (distance < closest) {
          closest = distance;
          button = candidate;
        }
      }
    }
    const onMap = !opening && !paper.open && (el == null ? void 0 : el.closest("#map"));
    const town = el == null ? void 0 : el.closest("[data-region]");
    let region = town ? Number(town.dataset.region) : onMap && !button ? hit(...coord({ clientX: x, clientY: y })) : -1;
    if (button && buttons.includes(button)) region = buttons.indexOf(button);
    if (targetButton !== button) {
      targetButton == null ? void 0 : targetButton.classList.remove("aim");
      targetButton = button;
      button == null ? void 0 : button.classList.add("aim");
    }
    if (hover !== region) {
      hover = region;
      tint();
      noteActivity();
    }
    if (action.click) {
      noteActivity();
      clearAim();
      if (button) button.click();
      else if (region >= 0) visit(region, true);
    }
  }
  const offline = document.documentElement.hasAttribute("data-offline");
  const localGames = offline || /^https?:$/.test(location.protocol) && /\/games\/seven-emirates\/(index\.html)?$/.test(location.pathname);
  const keys = ["inletSurvey:complete:v1", "powerUnderPressure:best:v1", "wasteWarriors:best:v2", "natureLab:awards:v1", "pearlDiver:best:v1", "beforeTheFlood:best:v1", "fujairah2050:best:v1"].map((key) => "sevenEmirates:" + key);
  let assetScript = null;
  let game = null;
  let available = localGames;
  let passportState = [];
  let cache = {};
  let txn = 0;
  let flight;
  let ride;
  let watch;
  let timeout;
  let readyTimer;
  let screenScroll = 0;
  function read(i) {
    if (!localGames) return null;
    if (!available) return cache[i];
    try {
      return localStorage.getItem(keys[i]);
    } catch (e) {
      available = false;
      return cache[i];
    }
  }
  function save(i, value) {
    cache[i] = value;
    try {
      localStorage.setItem(keys[i], value);
    } catch (e) {
      available = false;
    }
  }
  function stamped(i) {
    const v = read(i);
    if (i === 0) return v === "done";
    if (i === 3) return v === "7";
    if (i === 2) return /^[23]$/.test(v);
    if (i === 4) {
      try {
        const data = JSON.parse(v);
        return (data == null ? void 0 : data.history) === true && data.survey === true && [9, 12].includes(data.score);
      } catch (e) {
        return false;
      }
    }
    return /^[123]$/.test(v);
  }
  let unlockedAtStart = false;
  function refreshBook() {
    passportState = reg.map((r, i) => stamped(i));
    const count = passportState.filter(Boolean).length;
    updateExpo();
    if (count !== 7) {
      closeFilm();
      closeAward();
    }
    $("passport").querySelector("span").textContent = t("Passport", "\u062C\u0648\u0627\u0632\u064A");
    $("passport").querySelector("b").textContent = localGames ? fmt(count + "/7") : "";
    label("passport", t("Environmental Passport", "\u062C\u0648\u0627\u0632 \u0627\u0644\u0633\u0641\u0631 \u0627\u0644\u0628\u064A\u0626\u064A"));
    $("passportTitle").textContent = t("Environmental Passport", "\u062C\u0648\u0627\u0632 \u0627\u0644\u0633\u0641\u0631 \u0627\u0644\u0628\u064A\u0626\u064A");
    $("progressNote").textContent = !localGames ? t("This preview opens the games online. Open the complete edition to collect stamps on this map.", "\u062A\u0641\u062A\u062D \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0639\u0628\u0631 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A. \u0627\u0641\u062A\u062D\u064A \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u0644\u062C\u0645\u0639 \u0627\u0644\u0623\u062E\u062A\u0627\u0645 \u0639\u0644\u0649 \u0627\u0644\u062E\u0631\u064A\u0637\u0629.") : !available ? t("Storage is unavailable. New map stamps may only last for this visit.", "\u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D. \u0642\u062F \u062A\u0628\u0642\u0649 \u0627\u0644\u0623\u062E\u062A\u0627\u0645 \u0627\u0644\u062C\u062F\u064A\u062F\u0629 \u0644\u0647\u0630\u0647 \u0627\u0644\u0632\u064A\u0627\u0631\u0629 \u0641\u0642\u0637.") : count === 7 ? t("All seven missions complete on this browser!", "\u0623\u0643\u0645\u0644\u062A\u0650 \u0627\u0644\u0645\u0647\u0645\u0627\u062A \u0627\u0644\u0633\u0628\u0639 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u0651\u062D!") : t("Complete a mission to earn its badge. Select an earned badge to see your impact.", "\u0623\u0643\u0645\u0644\u064A \u0645\u0647\u0645\u0629 \u0644\u062A\u062D\u0635\u0644\u064A \u0639\u0644\u0649 \u0634\u0627\u0631\u062A\u0647\u0627. \u0627\u062E\u062A\u0627\u0631\u064A \u0634\u0627\u0631\u0629\u064B \u062D\u0635\u0644\u062A\u0650 \u0639\u0644\u064A\u0647\u0627 \u0644\u062A\u0634\u0627\u0647\u062F\u064A \u0623\u062B\u0631 \u0642\u0631\u0627\u0631\u0627\u062A\u0643\u0650.");
    label("leaveBook", t("Close", "\u0625\u063A\u0644\u0627\u0642"));
    syncHavens();
    tint();
    if ($("collection").open) renderPassport();
    const win = t("Badge earned", "\u062D\u0635\u0644\u062A\u0650 \u0639\u0644\u0649 \u0634\u0627\u0631\u0629");
    $("seal").textContent = "\u2713 " + win;
    $("seal").hidden = !passportState[sel];
    buttons.forEach((b, i) => {
      b.classList.toggle("done", passportState[i]);
      b.setAttribute("aria-label", reg[i][ar ? 1 : 0] + (passportState[i] ? " \xB7 " + win : ""));
    });
    if (game) {
      const first = passportState[sel] && !$("status").textContent;
      $("status").textContent = passportState[sel] ? "\u2713 " + win : "";
      if (first && !reduce.matches && $("curtain").hidden) $("status").animate([{ opacity: 0, transform: "scale(1.18)" }, { opacity: 1, transform: "scale(1)" }], { duration: 360, easing: "ease-out" });
    }
  }
  $("passport").onclick = openBook;
  $("leaveBook").onclick = () => $("collection").close();
  window.addEventListener("storage", refreshBook);
  window.addEventListener("pageshow", refreshBook);
  function watchAwards(doc) {
    if (sel !== 0 && sel !== 3) return;
    const check = () => {
      if (sel === 0 && doc.querySelector('[data-do="free"]') && !stamped(0)) {
        save(0, "done");
        refreshBook();
      }
      if (sel === 3) {
        const saved = read(3), mask = /^[0-7]$/.test(saved) ? Number(saved) : 0;
        const total = ["eco", "burn", "night"].reduce((v, id, i) => {
          var _a;
          return ((_a = doc.getElementById(id)) == null ? void 0 : _a.dataset.phase) === "award" ? v | 1 << i : v;
        }, mask);
        if (total !== mask) {
          save(3, String(total));
          refreshBook();
        }
      }
    };
    watch = new MutationObserver(check);
    if (sel === 0) watch.observe(doc.body, { childList: true, subtree: true });
    else for (const id of ["eco", "burn", "night"]) {
      const el = doc.getElementById(id);
      if (el) watch.observe(el, { attributes: true, attributeFilter: ["data-phase"] });
    }
    check();
  }
  const textForFlight = [
    ["Following the mangrove channels", "\u0646\u062D\u0644\u0651\u0642 \u0641\u0648\u0642 \u0642\u0646\u0648\u0627\u062A \u0627\u0644\u0642\u0631\u0645"],
    ["Approaching the office tower", "\u0646\u0642\u062A\u0631\u0628 \u0645\u0646 \u0628\u0631\u062C \u0627\u0644\u0645\u0643\u0627\u062A\u0628"],
    ["Entering the recycling plant", "\u0646\u062F\u062E\u0644 \u0645\u0635\u0646\u0639 \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u062A\u062F\u0648\u064A\u0631"],
    ["Climbing into the hills of Masfout", "\u0646\u0635\u0639\u062F \u0625\u0644\u0649 \u062C\u0628\u0627\u0644 \u0645\u0635\u0641\u0648\u062A"],
    ["Sailing towards the oyster beds", "\u0646\u0628\u062D\u0631 \u0646\u062D\u0648 \u0645\u063A\u0627\u0635\u0627\u062A \u0627\u0644\u0644\u0624\u0644\u0624"],
    ["Following the wadi into the mountains", "\u0646\u062A\u0628\u0639 \u0645\u062C\u0631\u0649 \u0627\u0644\u0648\u0627\u062F\u064A \u0628\u064A\u0646 \u0627\u0644\u062C\u0628\u0627\u0644"],
    ["Arriving on the Gulf of Oman", "\u0646\u0635\u0644 \u0625\u0644\u0649 \u0633\u0627\u062D\u0644 \u062E\u0644\u064A\u062C \u0639\u064F\u0645\u0627\u0646"]
  ];
  const focusPoints = [[38.242, 5.052], [128.038, -78.635], [139.897, -93.724], [211.628, -36.484], [156.731, -118.271], [205, -149], [234.588, -71.628]];
  const cameraMoves = [[53, 58], [52, 35], [66, 46], [39, 56], [57, 67], [70, 53], [60, 62]];
  function failLaunch() {
    if (!game) return;
    $("direct").hidden = false;
    $("glow").hidden = true;
    $("wait").textContent = t("Taking longer than expected. You can open the mission directly.", "\u064A\u0633\u062A\u063A\u0631\u0642 \u0627\u0644\u062A\u062D\u0645\u064A\u0644 \u0648\u0642\u062A\u0627\u064B \u0623\u0637\u0648\u0644. \u064A\u0645\u0643\u0646\u0643 \u0641\u062A\u062D \u0627\u0644\u0645\u0647\u0645\u0629 \u0645\u0628\u0627\u0634\u0631\u0629.");
  }
  function leaveMission() {
    if (!game) return;
    ++txn;
    clearTimeout(timeout);
    clearTimeout(readyTimer);
    watch == null ? void 0 : watch.disconnect();
    watch = null;
    assetScript == null ? void 0 : assetScript.remove();
    assetScript = null;
    game.remove();
    game = null;
    for (const el of document.querySelectorAll("#markers,#wires,#topos,#heading,#compass,#scale,#tools,#mission,#atlas header,#source")) cancelEffects(el);
    ride == null ? void 0 : ride.cancel();
    flight == null ? void 0 : flight.cancel();
    cancelEffects($("journey"));
    $("journey").hidden = true;
    $("screen").inert = false;
    $("atlas").inert = false;
    document.body.classList.remove("travel");
    window.scrollTo(0, screenScroll);
    if (!reduce.matches) $("atlas").animate([{ opacity: 0.4, transform: "scale(1.035)" }, { opacity: 1, transform: "scale(1)" }], { duration: 460, easing: "cubic-bezier(.22,.7,.3,1)" });
    refreshBook();
    wake();
    $("play").focus({ preventScroll: true });
    if (!returning && !unlockedAtStart && passportState[sel]) showHaven(sel, true);
  }
  function launch(e, fromChapter = false) {
    if (!fromChapter && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) return;
    e.preventDefault();
    if (game) return;
    if (combined) stopHands();
    const ticket = ++txn, index = sel, r = reg[index], url = localGames && !offline ? new URL("../" + r[6] + "/index.html", location.href).href : $("play").href;
    const langURL = url + (ar ? "?lang=ar" : "");
    unlockedAtStart = passportState[index];
    pauseScene();
    screenScroll = scrollY;
    if (compact() && scrollY > 0) window.scrollTo(0, 0);
    travelLight(index);
    const hold = reduce.matches ? 0 : 2180;
    const created = performance.now();
    const frame = document.createElement("iframe");
    game = frame;
    frame.title = r[ar ? 3 : 2];
    frame.allow = "autoplay; fullscreen";
    frame.allowFullscreen = true;
    const curtain = $("curtain"), trip = $("journey");
    $("back").querySelector("span").textContent = t("Map", "\u0627\u0644\u062E\u0631\u064A\u0637\u0629");
    $("barTitle").textContent = r[ar ? 1 : 0] + "  \xB7  " + r[ar ? 3 : 2];
    $("status").textContent = "";
    label("standalone", t("Open mission in a new tab", "\u0641\u062A\u062D \u0627\u0644\u0645\u0647\u0645\u0629 \u0641\u064A \u0639\u0644\u0627\u0645\u0629 \u062A\u0628\u0648\u064A\u0628 \u062C\u062F\u064A\u062F\u0629"));
    $("standalone").href = $("direct").href = langURL;
    $("direct").hidden = true;
    $("direct").textContent = t("Open mission", "\u0627\u0641\u062A\u062D\u064A \u0627\u0644\u0645\u0647\u0645\u0629");
    $("glow").hidden = false;
    $("region").innerHTML = icon(index) + r[ar ? 1 : 0];
    $("arrival").textContent = r[ar ? 3 : 2];
    $("wait").textContent = textForFlight[index][ar ? 1 : 0];
    $("vista").src = photos[index];
    $("vista").style.transformOrigin = cameraMoves[index].map((x) => x + "%").join(" ");
    $("atlas").inert = true;
    $("screen").inert = true;
    document.body.classList.add("travel");
    trip.hidden = false;
    curtain.hidden = false;
    $("back").focus({ preventScroll: true });
    refreshBook();
    if (!reduce.matches) {
      if (!fromChapter) {
        const [x, y] = P(...focusPoints[index]);
        const h = $("map").clientHeight;
        const focusX = clamp(x, 0, W), focusY = clamp(y, 0, h);
        const origin = focusX + "px " + focusY + "px";
        const zoomTo = "translate(" + (W * 0.5 - focusX) * 0.83 + "px," + (h * 0.5 - focusY) * 0.83 + "px) scale(2.7)";
        for (const el of document.querySelectorAll("#markers,#wires,#topos,#heading,#compass,#scale,#tools,#mission,#atlas header,#source")) {
          el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: "ease-in", fill: "both" });
        }
        flight = $("map").animate([{ transformOrigin: origin, transform: "scale(1)" }, { transformOrigin: origin, transform: zoomTo }], { duration: 1100, easing: "cubic-bezier(.52,0,.23,1)", fill: "both" });
        trip.animate([{ opacity: 0 }, { opacity: 1 }], { delay: 250, duration: 730, fill: "both", easing: "ease-in-out" });
      }
      ride = $("vista").animate([{ transform: "scale(1.16)" }, { transform: "scale(1)" }], { duration: 4500, easing: "cubic-bezier(.24,.62,.36,1)", fill: "both" });
      $("entry").animate([{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }], { delay: 490, duration: 610, easing: "ease-out", fill: "both" });
    }
    timeout = setTimeout(failLaunch, 11e3);
    frame.onerror = failLaunch;
    frame.onload = async () => {
      var _a;
      if (ticket !== txn) return;
      if (localGames) {
        let doc;
        try {
          doc = frame.contentDocument;
        } catch (e2) {
        }
        if (!doc || !doc.querySelector("button")) return failLaunch();
        if (!offline && !doc.location.pathname.endsWith("/" + r[6] + "/index.html")) return;
        if (ar && doc.documentElement.lang !== "ar") (_a = doc.querySelector(index === 0 ? '[data-do="lang"]' : "#lang")) == null ? void 0 : _a.click();
        watch == null ? void 0 : watch.disconnect();
        watchAwards(doc);
        watchActivity(doc);
        await Promise.race([doc.fonts.ready, new Promise((resolve) => setTimeout(resolve, 1800))]);
      }
      if (ticket !== txn) return;
      clearTimeout(timeout);
      clearTimeout(readyTimer);
      readyTimer = setTimeout(async () => {
        if (ticket !== txn) return;
        if (!reduce.matches) {
          $("entry").animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-12px)" }], { duration: 205, fill: "both", easing: "ease-out" });
          const fade = curtain.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 105, duration: 530, fill: "both", easing: "ease-in-out" });
          try {
            await fade.finished;
          } catch (e2) {
            return;
          }
        }
        if (ticket !== txn) return;
        curtain.hidden = true;
        $("ambience").replaceChildren();
        $("screen").inert = false;
        flight == null ? void 0 : flight.cancel();
        ride == null ? void 0 : ride.cancel();
        frame.focus({ preventScroll: true });
      }, Math.max(0, hold - (performance.now() - created)));
    };
    function mount() {
      if (ticket === txn) $("screen").replaceChildren(frame);
    }
    if (offline) {
      assetScript = document.createElement("script");
      assetScript.src = "games/" + index + ".js";
      assetScript.onerror = failLaunch;
      assetScript.onload = () => {
        const html = window["atlasGame" + index];
        delete window["atlasGame" + index];
        if (ticket !== txn) return;
        if (!html) return failLaunch();
        frame.srcdoc = html;
        mount();
      };
      document.head.append(assetScript);
    } else {
      frame.src = langURL;
      mount();
    }
  }
  $("play").addEventListener("click", (e) => {
    if (!combined || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return launch(e);
    e.preventDefault();
    openChapter();
  });
  $("back").onclick = leaveMission;
  window.addEventListener("focus", refreshBook);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && game && !$("curtain").hidden) leaveMission();
  });
  const bookPages = ["abu-dhabi", "dubai", "sharjah", "ajman", "umm-al-quwain", "ras-al-khaimah", "fujairah"];
  const fromPage = localGames && !offline ? bookPages.indexOf(new URLSearchParams(location.search).get("book")) : -1;
  const query = new URLSearchParams(location.search);
  const combined = localGames && !offline && fromPage < 0 && query.get("journey") === "1";
  if (combined) {
    ar = query.get("lang") === "ar";
    initPortal();
  }
  if (fromPage >= 0) {
    sel = fromPage;
    document.getElementById("atlas").classList.add("book-atlas");
    $("bookReturn").hidden = false;
    $("bookReturn").onclick = () => {
      if (parent === window) location.assign("/eco-journey?chapter=" + bookPages[sel]);
      else parent.postMessage({ type: "atlas:book", chapter: bookPages[sel] }, location.origin);
    };
  }
  language();
  resize();
  if (document.fonts) document.fonts.ready.then(resize);
  observeSize(resize).observe($("map"));
  if (combined) openIntro();
  else if (fromPage < 0) beginAtlas();
  else wake();
  initExpo();
  document.documentElement.classList.add("atlas-ready");
  $("missionLinks").hidden = true;
  if (fromPage >= 0) {
    $("atlas").classList.add("from-page");
    setTimeout(() => $("atlas").classList.remove("from-page"), 2300);
    if (parent !== window) parent.postMessage({ type: "atlas:ready" }, location.origin);
  }
})();
