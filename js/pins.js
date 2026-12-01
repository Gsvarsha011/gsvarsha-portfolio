// Pins on a map: where visitors have come from.
//
// Beside you in the footer, a little globe, a toy from your set
// (js/foot-globe.js; no words, screen readers hear "Where are you visiting
// from?"). It opens a world map (#pins, a <dialog>), drawn as a field of small dots
// in your ink on the footer's paper, with everyone's pins on it: small
// terracotta dots. Hover or tap a pin and its name and month appear beside
// it, like a town on a printed map. Scroll, pinch
// or use + and − to zoom in on a country; drag to look around. Click (or
// tap) your place and a small field opens right beside your pin: type your
// name, press Enter.
//
// Keyboard: the map takes focus; the arrow keys move it, + and − zoom, and
// Enter drops your pin in the middle of the view (where the small cross
// is).
//
// Pins are kept to one decimal place (about ten kilometres), so a pin says
// roughly where, never exactly.
//
// Where the pins live: /api/pin (api/pin.js, a Vercel function) keeps them
// for everyone. Until that has a store set up, or when it can't be reached,
// each visitor sees only the pins they dropped, kept in this browser.
import { LAND } from "./world-land.js";
import { initFootGlobe } from "./foot-globe.js";

const API = "/api/pin";
const KEY = "gs-pins";
const BLOCK = ["fuck", "shit", "bitch", "cunt", "dick", "pussy", "nigg", "fagg", "slut", "whore", "rape", "porn", "asshole", "bastard", "chutiya", "madarchod", "bhenchod", "behenchod", "randi", "gaand", "bsdk", "lund"];
const clean = (v) => String(v || "").replace(/[\u0000-\u001F\u007F<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 24);
const rude = (v) => { const s = v.toLowerCase().replace(/[^a-z]/g, ""); return BLOCK.some((w) => s.includes(w)); };
const month = (t) => new Date(t).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
const BOTTOM = LAND.top - LAND.rows * LAND.step;

// the land, as a list of columns per row (made once, shared)
let LAND_ROWS = null;
function landRows() {
  if (LAND_ROWS) return LAND_ROWS;
  const raw = atob(LAND.bits);
  const rows = [];
  for (let r = 0; r < LAND.rows; r++) {
    const cols = [];
    for (let c = 0; c < LAND.cols; c++) {
      const i = r * LAND.cols + c;
      if ((raw.charCodeAt(i >> 3) >> (i & 7)) & 1) cols.push(c);
    }
    rows.push(Int16Array.from(cols));
  }
  return (LAND_ROWS = rows);
}

const local = {
  read() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } },
  write(list) { try { localStorage.setItem(KEY, JSON.stringify(list.slice(-20))); } catch {} },
};
const valid = (p) => p && typeof p.id === "string" && clean(p.name) && Number.isFinite(+p.lat) && Number.isFinite(+p.lon) && Math.abs(p.lat) <= 85 && Math.abs(p.lon) <= 180 && Number.isFinite(+p.at);


export function initPins() {
  const open = document.querySelector("[data-pins-open]");
  const dlg = document.querySelector("[data-pins]");
  if (!open || !dlg) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = dlg.querySelector("[data-pins-map]");
  const tip = dlg.querySelector("[data-pins-tip]");
  const count = dlg.querySelector("[data-pins-count]");
  const form = dlg.querySelector("[data-pins-form]");
  const hint = dlg.querySelector("[data-pins-hint]");
  const nameIn = form.querySelector("input[name=name]");
  const coords = dlg.querySelector("[data-pins-coords]");
  const title = dlg.querySelector("#pins-title");
  let done = false; // pinned already, this time round
  const ctx = canvas.getContext("2d");
  let land = null;
  initFootGlobe(open);

  /* ---------- the pins: shared, or this browser ---------- */
  let pins = [];
  let shared = false;
  let mine = new Set(local.read().map((p) => p.id));
  async function load() {
    let remote = [];
    try {
      const r = await fetch(API, { headers: { accept: "application/json" } });
      if (r.ok) { const d = await r.json(); if (Array.isArray(d.pins)) { remote = d.pins; shared = true; } }
    } catch {}
    const byId = new Map();
    [...remote, ...local.read()].filter(valid).forEach((p) => byId.set(p.id, { ...p, name: clean(p.name), at: +p.at }));
    pins = [...byId.values()].sort((a, b) => a.at - b.at);
    say();
    draw();
  }
  async function save(p) {
    let out = { id: `l${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`, at: Date.now(), ...p };
    if (shared) {
      const r = await fetch(API, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(p) }).catch(() => null);
      if (r && r.status === 429) throw new Error("slow");
      if (r && r.ok) { const d = await r.json().catch(() => ({})); if (valid(d.pin)) out = d.pin; }
    }
    local.write([...local.read(), out]);
    mine.add(out.id);
    return out;
  }
  const say = () => {
    const n = pins.length;
    count.textContent = n === 0 ? "No pins yet" : n === 1 ? "1 pin" : `${n} pins`;
  };

  /* ---------- the view: zoom and pan ---------- */
  let W = 0, H = 0, VH = 0, dpr = 1; // the map's width and height, and the view's height
  let k = 1, kMin = 1, ox = 0, oy = 0; // screen = base * k + o
  let pending = null; // { lat, lon }
  let focusCross = false;
  const toBase = (lat, lon) => [((lon + 180) / 360) * W, ((LAND.top - lat) / (LAND.top - BOTTOM)) * H];
  const toScreen = (lat, lon) => { const [x, y] = toBase(lat, lon); return [x * k + ox, y * k + oy]; };
  const fromScreen = (sx, sy) => {
    const x = (sx - ox) / k, y = (sy - oy) / k;
    return [LAND.top - (y / H) * (LAND.top - BOTTOM), (x / W) * 360 - 180];
  };
  function clampView() {
    k = Math.min(12, Math.max(kMin, k));
    ox = Math.min(0, Math.max(W - W * k, ox));
    oy = Math.min(0, Math.max(VH - H * k, oy));
  }
  function size() {
    const w = canvas.clientWidth;
    if (!w) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const fx = W ? ox / W : 0, fy = H ? oy / H : 0;
    W = w;
    H = Math.round((w * LAND.rows) / LAND.cols);
    // on a narrow screen the whole world is a thin strip: the view is
    // taller, zoomed in just enough to fill it, and you drag across
    VH = w < 620 ? Math.round(Math.max(H, Math.min(300, innerHeight * 0.38))) : H;
    kMin = VH / H;
    canvas.style.height = `${VH}px`;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(VH * dpr);
    if (fresh) { k = kMin; ox = (W - W * k) / 2; oy = 0; fresh = false; }
    else { ox = fx * W; oy = fy * H; }
    clampView();
    draw();
  }
  let fresh = true;
  function zoomAt(f, sx, sy) {
    const nk = Math.min(12, Math.max(kMin, k * f));
    ox = sx - ((sx - ox) / k) * nk;
    oy = sy - ((sy - oy) / k) * nk;
    k = nk;
    clampView();
    draw();
  }

  /* ---------- drawing ---------- */
  let raf = 0;
  function draw() { if (!raf && W) raf = requestAnimationFrame(paint); }
  function paint(now) {
    raf = 0;
    if (!land) land = landRows();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, VH);
    if (labelled) placeLabel(labelled);
    // the land: a field of dots, fewer when far out so it stays fine
    const cell = (W / LAND.cols) * k;
    const stride = cell < 0.9 ? 4 : cell < 2.4 ? 2 : 1;
    const gap = cell * stride;
    const r = Math.min(gap * 0.32, 3.2);
    const r0 = Math.max(0, Math.floor(-oy / cell)), r1 = Math.min(LAND.rows, Math.ceil((VH - oy) / cell));
    const c0 = Math.max(0, Math.floor(-ox / cell)), c1 = Math.min(LAND.cols, Math.ceil((W - ox) / cell));
    ctx.fillStyle = "rgba(36, 34, 31, 0.3)";
    ctx.beginPath();
    for (let row = r0 - (r0 % stride); row < r1; row += stride) {
      const cols = land[row];
      const y = (row + 0.5) * cell + oy;
      for (let i = 0; i < cols.length; i++) {
        const c = cols[i];
        if (c < c0 || c >= c1 || c % stride) continue;
        const x = (c + 0.5) * cell + ox;
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
    }
    ctx.fill();
    // the pins
    const pr = Math.min(3.2 + (k - 1) * 0.35, 5.5);
    pins.forEach((p) => {
      const [x, y] = toScreen(p.lat, p.lon);
      if (x < -10 || y < -10 || x > W + 10 || y > VH + 10) return;
      ctx.beginPath();
      ctx.arc(x, y, pr + 1.6, 0, Math.PI * 2);
      ctx.fillStyle = "#FBF8F3";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, pr, 0, Math.PI * 2);
      ctx.fillStyle = "#B66A4B";
      ctx.fill();
    });
    // your pin, waiting: a soft ring that breathes
    if (pending) {
      const [x, y] = toScreen(pending.lat, pending.lon);
      const t = reduce.matches ? 0.5 : ((now || performance.now()) % 1600) / 1600;
      ctx.beginPath();
      ctx.arc(x, y, pr + 4 + t * 10, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(182, 106, 75, ${0.5 * (1 - t)})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, pr + 1.6, 0, Math.PI * 2);
      ctx.fillStyle = "#FBF8F3";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, pr + 0.6, 0, Math.PI * 2);
      ctx.fillStyle = "#B66A4B";
      ctx.fill();
      if (!reduce.matches && dlg.open) draw();
      placeDrop(x, y);
    }
    // keyboard: a small cross in the middle of the view
    if (focusCross) {
      ctx.strokeStyle = "rgba(36, 34, 31, 0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 7, VH / 2); ctx.lineTo(W / 2 + 7, VH / 2);
      ctx.moveTo(W / 2, VH / 2 - 7); ctx.lineTo(W / 2, VH / 2 + 7);
      ctx.stroke();
    }
  }

  /* ---------- pointing: drag to pan, click to pin, hover for names ---------- */
  const at = (e) => { const b = canvas.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const nearest = (sx, sy) => {
    let best = null, bd = 10;
    pins.forEach((p) => { const [x, y] = toScreen(p.lat, p.lon); const d = Math.hypot(x - sx, y - sy); if (d < bd) { bd = d; best = p; } });
    return best;
  };
  // a pin's name beside it, like a town on a printed map
  let labelled = null;
  function placeLabel(p) {
    const [x, y] = toScreen(p.lat, p.lon);
    const left = x > W - 150;
    tip.classList.toggle("is-left", left);
    tip.style.left = `${left ? x - 10 : x + 10}px`;
    tip.style.top = `${y}px`;
  }
  function showTip(p) {
    labelled = p;
    if (!p) return tip.classList.remove("is-on");
    tip.replaceChildren();
    const b = document.createElement("b");
    b.textContent = p.name;
    const s = document.createElement("span");
    s.textContent = month(p.at);
    tip.append(b, s);
    placeLabel(p);
    tip.classList.add("is-on");
  }
  // the name field sits right beside your pin
  function placeDrop(x, y) {
    if (form.hidden) return;
    const w = form.offsetWidth || 180;
    const left = x + 12 + w > W - 8;
    form.style.left = `${left ? x - 12 - w : x + 12}px`;
    form.style.top = `${Math.min(VH - 22, Math.max(22, y))}px`;
  }
  const fmt = (lat, lon) => `${Math.abs(lat).toFixed(1)}° ${lat >= 0 ? "N" : "S"}   ${Math.abs(lon).toFixed(1)}° ${lon >= 0 ? "E" : "W"}`;
  const setHint = (text, warn) => { hint.textContent = text; hint.classList.toggle("is-warn", !!warn); };

  const touches = new Map();
  let drag = null, pinch = null;
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    touches.set(e.pointerId, at(e));
    if (touches.size === 2) {
      const [a, b] = [...touches.values()];
      pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), k };
      drag = null;
    } else drag = { start: at(e), last: at(e), moved: false };
  });
  canvas.addEventListener("pointermove", (e) => {
    const p = at(e);
    if (touches.has(e.pointerId)) touches.set(e.pointerId, p);
    if (pinch && touches.size === 2) {
      const [a, b] = [...touches.values()];
      const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      zoomAt((pinch.k * d) / pinch.d / k, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
      return;
    }
    if (drag) {
      if (Math.hypot(p[0] - drag.start[0], p[1] - drag.start[1]) > 4) drag.moved = true;
      if (drag.moved) {
        ox += p[0] - drag.last[0];
        oy += p[1] - drag.last[1];
        drag.last = p;
        clampView();
        draw();
        if (labelled) placeLabel(labelled);
      }
      return;
    }
    const n = nearest(p[0], p[1]);
    if (n !== labelled) showTip(n);
    const [lat, lon] = fromScreen(p[0], p[1]);
    coords.textContent = fmt(lat, lon);
    canvas.style.cursor = n ? "default" : k > 1 ? "grab" : "crosshair";
  });
  const up = (e) => {
    touches.delete(e.pointerId);
    if (pinch && touches.size < 2) { pinch = null; drag = null; return; }
    if (drag && !drag.moved && e.type === "pointerup") {
      const p = at(e);
      const n = nearest(p[0], p[1]);
      if (n && e.pointerType === "touch") showTip(n);
      else if (!done) {
        // wait a moment: a second click is a double-click (zoom), not a pin
        const ll = fromScreen(p[0], p[1]);
        clearTimeout(clickT);
        clickT = setTimeout(() => choose(...ll), e.pointerType === "touch" ? 0 : 220);
      }
    }
    drag = null;
  };
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("pointerleave", () => { showTip(null); coords.textContent = ""; });
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    const p = at(e);
    zoomAt(Math.exp(-e.deltaY * 0.0022), p[0], p[1]);
  }, { passive: false });
  let clickT = 0;
  canvas.addEventListener("dblclick", (e) => { clearTimeout(clickT); const p = at(e); zoomAt(2, p[0], p[1]); });
  dlg.querySelectorAll("[data-zoom]").forEach((b) => b.addEventListener("click", () => zoomAt(b.dataset.zoom === "in" ? 1.8 : 1 / 1.8, W / 2, VH / 2)));
  // keyboard
  canvas.addEventListener("focus", () => { if (canvas.matches(":focus-visible")) { focusCross = true; draw(); } });
  canvas.addEventListener("blur", () => { focusCross = false; draw(); });
  canvas.addEventListener("keydown", (e) => {
    const step = 40;
    const moves = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
    if (moves[e.key]) { e.preventDefault(); ox += moves[e.key][0]; oy += moves[e.key][1]; clampView(); draw(); }
    else if (e.key === "+" || e.key === "=") { e.preventDefault(); zoomAt(1.6, W / 2, VH / 2); }
    else if (e.key === "-") { e.preventDefault(); zoomAt(1 / 1.6, W / 2, VH / 2); }
    else if (e.key === "Enter" && !done) { e.preventDefault(); choose(...fromScreen(W / 2, VH / 2)); }
  });

  function choose(lat, lon) {
    pending = { lat: Math.round(Math.max(-56, Math.min(80, lat)) * 10) / 10, lon: Math.round((((lon + 540) % 360) - 180) * 10) / 10 };
    form.hidden = false;
    setHint("Type your name, then press Enter.");
    draw();
    requestAnimationFrame(() => nameIn.focus({ preventScroll: true }));
  }
  // Escape in the name field takes the pin back, without closing the map
  nameIn.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    e.preventDefault();
    pending = null;
    form.hidden = true;
    setHint("Click your place on the map.");
    draw();
    canvas.focus({ preventScroll: true });
  });

  /* ---------- opening, pinning ---------- */
  const reset = () => {
    pending = null;
    done = false;
    form.hidden = true;
    nameIn.value = "";
    showTip(null);
    coords.textContent = "";
    setHint("Click your place on the map.");
    k = 1; ox = 0; oy = 0; fresh = true;
  };
  open.addEventListener("click", () => {
    reset();
    dlg.showModal();
    title.focus({ preventScroll: true });
    size();
  });
  dlg.querySelectorAll("[data-pins-close]").forEach((b) => b.addEventListener("click", () => dlg.close()));
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => open.focus({ preventScroll: true }));
  addEventListener("resize", () => dlg.open && size());

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!pending) return;
    const name = clean(nameIn.value);
    if (!name) { setHint("Add your name first.", true); nameIn.focus(); return; }
    if (rude(name)) { setHint("Maybe a different name?", true); nameIn.focus(); return; }
    const go = form.querySelector("[type=submit]");
    go.disabled = true;
    try {
      const p = await save({ name, lat: pending.lat, lon: pending.lon });
      const pin = { ...p, name: clean(p.name), at: +p.at };
      pins = [...pins.filter((x) => x.id !== p.id), pin];
      pending = null;
      done = true;
      nameIn.value = "";
      form.hidden = true;
      say();
      draw();
      showTip(pin);
      setHint("Pinned. Thank you for stopping by.");
      title.focus({ preventScroll: true });
    } catch {
      setHint("One moment, then try again.", true);
    } finally {
      go.disabled = false;
    }
  });

  say();
  // only fetch once the footer is near
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { io.disconnect(); load(); } }, { rootMargin: "400px 0px" });
    io.observe(open);
  } else load();
}
