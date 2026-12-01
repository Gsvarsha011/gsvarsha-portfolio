/* Projects: a vertical stack driven by the page's own scroll.
 *
 * The section is tall and its stage sticks for one screen. Scroll progress
 * through it becomes p, a position along the projects (0 = the first in
 * focus, n - 1 = the last). Every card works out its box from d, its
 * distance to the focal point (d = its index - p):
 *   |d| = 0   the big box in the middle of the lane, playing its reel
 *   |d| = 1   a slim box just above (d < 0) or below (d > 0), with its name
 *   |d| > 1   fading away past the slim one
 * Sizes and places move linearly with d, so the slim card below grows into
 * the big one as the big one shrinks into the slim card above, and the two
 * always meet with the same gap between them. Pure function of scroll: it
 * reverses exactly. When the scroll stops between two projects the page
 * glides to the nearer one.
 *
 * The first view (p = 0) has only the big box and the slim one below it.
 *
 * Without .motion (reduced motion, or no WebGL for the hero) the section
 * stays a plain list (css/projects.css).
 */
(() => {
  const root = document.documentElement;
  const section = document.querySelector("[data-work]");
  if (!section) return;
  const stage = section.querySelector(".work__stage");
  const lane = section.querySelector("[data-lane]");
  const slots = [...section.querySelectorAll("[data-slot]")];
  const infos = [...section.querySelectorAll("[data-info]")];
  const n = slots.length;

  // Case studies: each project's page
  const CASES = {
    spacture: "work/spacture-ai.html",
    spatiallite: "work/spatiallite.html",
    craft: "work/craft.html",
    flex: "work/flex-academy.html",
  };
  section.querySelectorAll("[data-case]").forEach((a) => {
    const url = CASES[a.dataset.case];
    if (url) a.href = url;
  });

  // Spatial Key has no case study: it opens a small card over the projects
  // with two ways to ask (without the script its link goes to Contact)
  const keycard = document.querySelector("[data-keycard]");
  if (keycard) {
    keycard.querySelector("[data-keycard-close]").addEventListener("click", () => keycard.close());
    keycard.addEventListener("click", (e) => {
      if (e.target === keycard) keycard.close(); // the backdrop
    });
  }
  const openKeycard = () => {
    if (!keycard) return false;
    keycard.showModal();
    keycard.focus(); // the card, not its close button
    return true;
  };
  infos.forEach((info) => {
    const a = info.querySelector("[data-locked]");
    if (a) a.addEventListener("click", (e) => openKeycard() && e.preventDefault());
  });

  const live = root.classList.contains("motion");
  if (!live) {
    slots.forEach((li) => {
      const a = li.querySelector("[data-locked]");
      if (a) a.addEventListener("click", (e) => openKeycard() && e.preventDefault());
    });
    return;
  }
  root.classList.add("work-stack");
  section.style.setProperty("--n", n);

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => {
    const t = clamp((v - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------- geometry ---------- */

  // the screen's height (100svh), the room the hero's handover takes before
  // the stack moves, the scroll per project and the hold after the last
  let G = { vh: 0, lead: 0, step: 0, tail: 0 };
  // the lane: where the cards live, in the stage's coordinates
  let L = { x: 0, y: 0, w: 0, h: 0, bigW: 0, bigH: 0, slimW: 0, slimH: 0, gap: 10 };

  function measure() {
    const vh = stage.offsetHeight || innerHeight;
    const phone = innerWidth <= 760;
    G = {
      vh,
      lead: vh * 0.45,
      step: vh * (phone ? 0.55 : 0.7),
      tail: vh * 0.2,
    };
    section.style.setProperty("--work-h", `${vh + G.lead + (n - 1) * G.step + G.tail}px`);
    L.x = lane.offsetLeft;
    L.y = lane.offsetTop;
    L.w = lane.offsetWidth;
    L.h = lane.offsetHeight;
    L.gap = phone ? 16 : 22;
    L.slimH = clamp(L.h * 0.1, 54, phone ? 62 : 64);
    // the big box: as wide as the lane allows at 16:10, and short enough
    // that a slim box fits above and below it
    const room = L.h - 2 * (L.slimH + L.gap);
    const ratio = phone ? 1.05 : 1.75;
    L.bigW = Math.min(L.w, room * ratio);
    L.bigH = Math.min(room, L.bigW / ratio);
    L.slimW = L.bigW * (phone ? 0.9 : 0.86);
  }

  // the card at distance d from the focal point: its box in the stage. With
  // the first project in focus there is no slim card above it, so the whole
  // stack sits that much higher (lift), and settles into the middle as the
  // second project comes in: no empty gap under the heading
  let atP = 0;
  function boxAt(d) {
    const a = Math.min(1, Math.abs(d));
    const w = lerp(L.bigW, L.slimW, a);
    const h = lerp(L.bigH, L.slimH, a);
    const s = Math.sign(d);
    // first step: from the middle to just past the big box; after that,
    // one slim box (and the gap) per step
    const near = L.bigH / 2 + L.gap + L.slimH / 2;
    const off = s * (near * a + (L.slimH + L.gap) * Math.max(0, Math.abs(d) - 1));
    const lift = (L.slimH + L.gap) * (1 - clamp(atP, 0, 1));
    const cx = L.x + L.w / 2, cy = L.y + L.h / 2 - lift;
    return {
      x: cx - w / 2,
      y: cy + off - h / 2,
      w,
      h,
      a,
      o: 1 - smooth(1, 1.6, Math.abs(d)),
      peek: smooth(0.3, 0.8, a),
    };
  }

  /* ---------- scroll ----------
     The page's scroll sets where the stack should be (target); what's drawn
     (shown) follows it with a soft, frame-rate independent ease, so a wheel's
     steps and a trackpad's jitter both turn into one smooth glide. */

  function rawP() {
    const top = section.getBoundingClientRect().top;
    return (-top - G.lead) / G.step;
  }
  const progress = () => clamp(rawP(), 0, n - 1);

  let current = -1;
  let inView = false;
  function setCurrent(i) {
    if (i === current) return;
    current = i;
    infos.forEach((el, j) => el.toggleAttribute("data-current", j === i));
    slots.forEach((li, j) => {
      li.toggleAttribute("data-current", j === i);
      const a = li.querySelector(".slot__card");
      a.setAttribute("aria-current", j === i ? "true" : "false");
    });
    reels.forEach((r, j) => (j === i && inView ? r.play() : r.pause()));
    // the next and the previous get ready while this one plays, so a
    // film is waiting when its box grows
    if (inView) [i - 1, i + 1].forEach((j) => reels[j]?.prepare());
  }

  let shown = 0;
  function place(p) {
    atP = p;
    slots.forEach((li, i) => {
      const d = i - p;
      const b = boxAt(d);
      const st = li.style;
      st.setProperty("--x", `${b.x.toFixed(2)}px`);
      st.setProperty("--y", `${b.y.toFixed(2)}px`);
      st.setProperty("--w", `${b.w.toFixed(2)}px`);
      st.setProperty("--h", `${b.h.toFixed(2)}px`);
      st.setProperty("--a", b.a.toFixed(4));
      st.setProperty("--o", b.o.toFixed(4));
      st.setProperty("--peek", b.peek.toFixed(4));
      li.toggleAttribute("data-near", Math.abs(d) < 1.3);
      li.style.zIndex = String(10 - Math.round(Math.abs(d) * 2));
    });
    setCurrent(Math.round(p));
    shown = p;
  }

  let raf = 0, last = 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    const target = progress();
    const k = 1 - Math.exp(-dt * 7.5);
    const next = Math.abs(target - shown) < 0.0005 ? target : shown + (target - shown) * k;
    place(next);
    raf = next === target ? 0 : requestAnimationFrame(frame);
  }
  function kick() {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  // when the scroll comes to rest between two projects, glide to the nearer
  // one, eased at both ends; any new wheel, touch, key or press stops it
  let restTimer = 0;
  let glide = 0;
  const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  function glideTo(top, ms = 750) {
    cancelAnimationFrame(glide);
    const from = scrollY, dist = top - from;
    if (Math.abs(dist) < 1) return;
    const t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / ms);
      scrollTo({ top: from + dist * easeIO(t), behavior: "instant" });
      glide = t < 1 ? requestAnimationFrame(step) : 0;
    };
    glide = requestAnimationFrame(step);
  }
  const stopGlide = () => { cancelAnimationFrame(glide); glide = 0; };
  ["wheel", "touchstart", "pointerdown", "keydown"].forEach((ev) => addEventListener(ev, stopGlide, { passive: true }));
  function settle() {
    if (glide) return;
    const raw = rawP();
    if (raw <= 0.02 || raw >= n - 1.02) return;
    const target = Math.round(raw);
    if (Math.abs(raw - target) < 0.004) return;
    glideTo(scrollY + (target - raw) * G.step, 420 + 380 * Math.abs(target - raw));
  }
  function onScroll() {
    kick();
    clearTimeout(restTimer);
    if (!glide) restTimer = setTimeout(settle, 140);
  }
  const offsetFor = (i) => section.getBoundingClientRect().top + scrollY + G.lead + i * G.step;
  function goTo(i, instant = false) {
    i = clamp(i, 0, n - 1);
    if (instant) { stopGlide(); scrollTo({ top: offsetFor(i), behavior: "instant" }); }
    else glideTo(offsetFor(i), 650 + 200 * Math.min(2, Math.abs(i - shown)));
  }

  /* ---------- clicks, keys ---------- */

  slots.forEach((li, i) => {
    const a = li.querySelector(".slot__card");
    a.addEventListener("click", (e) => {
      // a slim box: move to it
      if (i !== current) {
        e.preventDefault();
        goTo(i);
        return;
      }
      if (a.hasAttribute("data-locked") && openKeycard()) e.preventDefault();
    });
    // the keyboard: focusing a card brings it into focus
    a.addEventListener("focus", () => {
      if (root.getAttribute("data-input") === "key" && i !== current) goTo(i, true);
    });
  });
  section.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    if (rawP() < -0.2 || rawP() > n - 0.8) return;
    e.preventDefault();
    setTimeout(() => goTo(current + (e.key === "ArrowDown" ? 1 : -1)));
  });

  /* ---------- the films ----------
     Each big box plays its project's film: a scene built in code
     (data-film on .slot__media, js/scenes.js), or else a video file
     (data-video): full-bleed, muted and looping. Until that file exists (or if it can't load) the box
     simply shows its still picture. Nothing loads until a project first
     comes into focus; only the one in focus plays, only while on screen. */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  function createReel(li) {
    const media = li.querySelector(".slot__media");
    // a film built in code (js/scenes.js), when the project has one
    const name = media.dataset.film;
    if (name && window.GSScenes && window.GSScenes.has(name)) {
      let scene = null;
      const make = () => { if (!scene) scene = window.GSScenes.build(name, media); };
      return {
        prepare() { if (!reduce.matches) make(); },
        play() {
          if (reduce.matches) return;
          make();
          scene.play();
        },
        pause() { if (scene) scene.pause(); },
      };
    }
    const src = media.dataset.video || "";
    const still = media.querySelector(".slot__shot");
    let video = null, broken = !src, playing = false;
    function build() {
      if (video || broken) return;
      video = document.createElement("video");
      video.className = "slot__shot slot__video";
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "auto";
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("aria-hidden", "true");
      video.poster = still.currentSrc || still.src;
      // shown once it can play; on error it's removed and the still stays
      video.addEventListener("playing", () => { video.classList.add("is-on"); still.classList.remove("is-on"); }, { once: true });
      video.addEventListener("error", () => { broken = true; still.classList.add("is-on"); video.remove(); video = null; }, { once: true });
      video.src = src;
      media.insertBefore(video, still.nextSibling);
    }
    return {
      prepare() { if (!reduce.matches) build(); },
      play() {
        if (reduce.matches || broken || playing) return;
        build();
        if (!video) return;
        playing = true;
        const p = video.play();
        if (p && p.catch) p.catch(() => {});
      },
      pause() {
        playing = false;
        if (video) video.pause();
      },
    };
  }
  const reels = slots.map(createReel);
  // only while the section is on screen
  new IntersectionObserver((es) => {
    inView = es[es.length - 1].isIntersecting && !section.hasAttribute("data-waiting");
    reels.forEach((r, j) => (inView && j === current ? r.play() : r.pause()));
  }).observe(section);
  // (the hero holds the section hidden until its handover)
  document.addEventListener("work:visible", (e) => {
    inView = e.detail;
    reels.forEach((r, j) => (inView && j === current ? r.play() : r.pause()));
    if (inView) [current - 1, current + 1].forEach((j) => reels[j]?.prepare());
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) reels.forEach((r) => r.pause());
    else if (inView) reels[current]?.play();
  });

  /* ---------- the opening view, painted for the laptop ----------
     The hero's 3D laptop shows the projects before the real stage fades in
     over it (js/hero.js). paintWork(canvas, rect) draws the stage at p = 0,
     where rect is the part of the viewport the laptop screen covers once
     the camera arrives. */
  const canUseImages = (img) => location.protocol !== "file:" || img.src.startsWith("data:");
  const range = document.createRange();
  const metrics = new Map();
  function fontOf(ctx, cs) {
    const font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    let m = metrics.get(font);
    if (!m) {
      ctx.font = font;
      const t = ctx.measureText("Hg");
      m = { asc: t.fontBoundingBoxAscent, desc: t.fontBoundingBoxDescent };
      metrics.set(font, m);
    }
    ctx.font = font;
    ctx.fillStyle = cs.color;
    if ("letterSpacing" in ctx) ctx.letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
    return m;
  }
  const baselineIn = (box, m) => box.y + (box.h - (m.asc + m.desc)) / 2 + m.asc;
  // every word inside el, where it sits relative to origin
  function paintText(ctx, el, origin) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const cs = getComputedStyle(node.parentElement);
      const m = fontOf(ctx, cs);
      const re = /\S+/g;
      let w;
      while ((w = re.exec(node.data))) {
        range.setStart(node, w.index);
        range.setEnd(node, w.index + w[0].length);
        const r = range.getClientRects()[0];
        if (!r) continue;
        ctx.fillText(w[0], r.left - origin.left, baselineIn({ y: r.top - origin.top, h: r.height }, m));
      }
    }
  }
  function cover(ctx, img, x, y, w, h) {
    if (!img || !canUseImages(img) || !img.complete || !img.naturalWidth) return;
    const k = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const iw = img.naturalWidth * k, ih = img.naturalHeight * k;
    ctx.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
  }

  function paintWork(canvas, rect) {
    if (!L.w) measure();
    const ctx = canvas.getContext("2d");
    const sx = canvas.width / rect.w, sy = canvas.height / rect.h;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(sx, 0, 0, sy, -rect.x * sx, -rect.y * sy);
    ctx.fillStyle = "#F0EBE3"; // the stage's own paper
    ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
    // the stage, as if stuck at the top of the screen
    const sb = stage.getBoundingClientRect();
    const origin = { left: sb.left, top: sb.top };

    paintText(ctx, section.querySelector(".work__heading"), origin);
    // the big box and the slim one under it, drawn from the same geometry
    // (boxAt at p = 0) and the same styles as the real stack, so the laptop's
    // screen and the projects that fade in over it match exactly
    const radius = parseFloat(getComputedStyle(section).getPropertyValue("--radius-card")) || 18;
    const keepP = atP;
    atP = 0;
    const big = boxAt(0);
    const slim = n > 1 ? boxAt(1) : null;
    atP = keepP;
    const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };
    // its shadow, then the picture
    ctx.save();
    ctx.shadowColor = "rgba(60, 40, 28, 0.28)";
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 28;
    ctx.fillStyle = "#E4DACD";
    rr(big.x, big.y, big.w, big.h, radius);
    ctx.fill();
    ctx.restore();
    ctx.save();
    rr(big.x, big.y, big.w, big.h, radius);
    ctx.clip();
    const pic = slots[0].querySelector(".slot__shot");
    cover(ctx, pic, big.x, big.y, big.w, big.h);
    ctx.restore();
    // the soft shade from its top edge, under the name (css .slot__media::before)
    ctx.save();
    rr(big.x, big.y, big.w, big.h, radius);
    ctx.clip();
    const sh = big.h * 0.38;
    const sg = ctx.createLinearGradient(0, big.y, 0, big.y + sh);
    sg.addColorStop(0, "rgba(18, 14, 11, 0.5)");
    sg.addColorStop(0.45, "rgba(18, 14, 11, 0.22)");
    sg.addColorStop(1, "rgba(18, 14, 11, 0)");
    ctx.fillStyle = sg;
    ctx.fillRect(big.x, big.y, big.w, sh);
    ctx.restore();
    // the name top left; the arrow's frosted circle bottom right
    const card = slots[0].querySelector(".slot__card");
    const chip = (el, x, y) => {
      ctx.save();
      ctx.shadowColor = "rgba(30, 22, 16, 0.25)";
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 8;
      ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
      rr(x, y, el.offsetWidth, el.offsetHeight, el.offsetHeight / 2);
      ctx.fill();
      ctx.restore();
    };
    const label = slots[0].querySelector(".slot__label");
    if (label && label.offsetWidth) {
      const lx = big.x + label.offsetLeft, ly = big.y + label.offsetTop;
      for (const span of label.children) {
        const cs = getComputedStyle(span);
        if (cs.display === "none") continue;
        const m = fontOf(ctx, cs);
        ctx.fillText(span.textContent, lx + span.offsetLeft, baselineIn({ y: ly + span.offsetTop, h: span.offsetHeight }, m));
      }
    }
    const go = slots[0].querySelector(".slot__go");
    if (go && go.offsetWidth && getComputedStyle(go).display !== "none") {
      const gx = big.x + big.w - (card.offsetWidth - go.offsetLeft), gy = big.y + big.h - (card.offsetHeight - go.offsetTop);
      chip(go, gx, gy);
      const icon = go.querySelector("svg");
      const ir = icon.getBoundingClientRect(), gr = go.getBoundingClientRect();
      const k = go.offsetWidth / (gr.width || go.offsetWidth);
      const size = (ir.width || 15) * k;
      ctx.save();
      ctx.translate(gx + (go.offsetWidth - size) / 2, gy + (go.offsetHeight - size) / 2);
      ctx.scale(size / 256, size / 256);
      ctx.fillStyle = "#24221F";
      icon.querySelectorAll("path").forEach((p) => ctx.fill(new Path2D(p.getAttribute("d"))));
      ctx.restore();
    }
    if (slim) {
      const b = slim;
      const r = b.h / 2; // fully rounded, like the live card
      // its white bloom and faint shade, then the white card (css/projects.css)
      ctx.save();
      ctx.shadowColor = "rgba(255, 255, 255, 0.9)";
      ctx.shadowBlur = 36;
      ctx.fillStyle = "#FFFFFF";
      rr(b.x, b.y, b.w, b.h, r);
      ctx.fill();
      ctx.shadowColor = "rgba(60, 40, 28, 0.22)";
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 12;
      ctx.fill();
      ctx.restore();
      ctx.save();
      rr(b.x, b.y, b.w, b.h, r);
      ctx.clip();
      const lg = ctx.createLinearGradient(0, b.y, 0, b.y + b.h);
      lg.addColorStop(0, "#FFFFFF");
      lg.addColorStop(1, "#FCFAF7");
      ctx.fillStyle = lg;
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.restore();
      const peek = slots[1].querySelector(".slot__peek");
      const pcs = getComputedStyle(peek);
      const padL = parseFloat(pcs.paddingLeft) || 22, padR = parseFloat(pcs.paddingRight) || 10;
      const name = slots[1].querySelector(".slot__peek-name");
      const kind = slots[1].querySelector(".slot__peek-kind");
      const ncs = getComputedStyle(name), kcs = getComputedStyle(kind);
      // side by side on desktop; on phones the kind sits under the name
      const stacked = getComputedStyle(name.parentElement).flexDirection === "column";
      const nh = parseFloat(ncs.lineHeight) || 20, kh = parseFloat(kcs.lineHeight) || 16;
      const m = fontOf(ctx, ncs);
      const top = stacked ? b.y + (b.h - nh - kh - 2) / 2 : b.y;
      ctx.fillText(name.textContent, b.x + padL, baselineIn(stacked ? { y: top, h: nh } : { y: b.y, h: b.h }, m));
      const nw = ctx.measureText(name.textContent).width;
      const km = fontOf(ctx, kcs);
      if (stacked) ctx.fillText(kind.textContent, b.x + padL, baselineIn({ y: top + nh + 2, h: kh }, km));
      else ctx.fillText(kind.textContent, b.x + padL + nw + 14, baselineIn({ y: b.y, h: b.h }, km));
      const ph = Math.min(b.h - 20, 52), pw = ph * 1.6;
      const px = b.x + b.w - padR - pw, py = b.y + (b.h - ph) / 2;
      ctx.save();
      rr(px, py, pw, ph, ph / 2);
      ctx.clip();
      const small = slots[1].querySelector(".slot__peek-pic img");
      cover(ctx, small && small.complete && small.naturalWidth ? small : slots[1].querySelector(".slot__shot"), px, py, pw, ph);
      ctx.restore();
    }
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
  }
  window.paintWork = paintWork;
  const changed = () => document.dispatchEvent(new Event("work:changed"));
  section.querySelectorAll("img").forEach((img) => !img.complete && img.addEventListener("load", changed, { once: true }));

  function onResize() {
    measure();
    place(progress());
    changed();
  }
  if (document.fonts) document.fonts.ready.then(onResize);
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onResize);
  new ResizeObserver(() => onResize()).observe(lane);

  measure();
  place(progress());
})();
