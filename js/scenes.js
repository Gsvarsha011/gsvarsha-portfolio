/* The project films: a short scene per project, built in code, that plays
 * in its big box on the home page (js/projects.js asks for it through
 * data-film on .slot__media).
 *
 * Each scene fills its box edge to edge: the project's real screens follow
 * one another (a frame each, crossfading; a tall one scrolls slowly), a cursor
 * moves and clicks the real buttons, and a small card or two floats in
 * beside the window. About 14 seconds, then it loops without a seam: the
 * first screen fades back in over the last.
 *
 * The screens play on a 16 : 10 stage that covers the box (cropped at the
 * edges where the box is a different shape), and everything on it is
 * placed in the stage's own units (cqw: a hundredth of its width). Every movement is a Web Animation on one shared clock,
 * so a scene pauses and plays as a whole.
 *
 * To change a scene, edit SCENES below: its screens (`frames`: the image,
 * its size, when it shows, and how far a tall one scrolls), the cursor's
 * stops (`cursor`: when, which screen, where on that screen as fractions
 * of the image, and whether it clicks), and its cards.
 */
(() => {
  const D = 14; // seconds per loop
  const VIEW = 0.625; // the window's screen area is 16 : 10
  const W = "assets/work/";

  /* ---------- the scenes ---------- */
  const SCENES = {
    craft: {
      tone: "dark",
      frames: [
        { src: W + "craft/sections/00-cover.webp", w: 2880, h: 1800, at: [0, 3.6] },
        { src: W + "craft/sections/02-intent.webp", w: 2880, h: 1926, at: [3.6, 8.8], scroll: [4.2, 8.4] },
        { src: W + "craft/sections/01-before-after.webp", w: 2880, h: 1512, at: [8.8, 13.4] },
      ],
      cursor: [
        { t: 0, f: 0, x: 0.78, y: 0.92 },
        { t: 2.5, f: 0, x: 0.452, y: 0.479, click: 2.9 },
        { t: 3.6, f: 0, x: 0.452, y: 0.479 },
        { t: 6.6, f: 1, x: 0.83, y: 0.66, s: 1 },
        { t: 8.6, f: 1, x: 0.83, y: 0.66, s: 1 },
        { t: 10.2, f: 2, x: 0.393, y: 0.459 },
        { t: 12.6, f: 2, x: 0.62, y: 0.52 },
        { t: 14, f: 0, x: 0.78, y: 0.92 },
      ],
      cards: [
        {
          cls: "scene__card--brief", at: [4.4, 8.8],
          html: '<span class="scene__eyebrow">Your brief</span><span class="scene__type" data-type="4.9,6.6">Launch Tower B by Thursday.</span><span class="scene__meta">4 inputs · 1 deadline</span>',
        },
        {
          cls: "scene__card--chip", at: [10.4, 13.2],
          html: '<span class="scene__dot"></span>6 outputs ready <b>4K</b>',
        },
      ],
    },

    "spacture-ai": {
      tone: "light",
      frames: [
        { video: W + "spacture-ai/motion/hero.mp4", src: W + "spacture-ai/motion/hero.webp", w: 1440, h: 936, at: [0, 4.4] },
        { src: W + "spacture-ai/sections/05-state-1.webp", w: 2560, h: 1664, at: [4.4, 6.0] },
        { src: W + "spacture-ai/sections/06-state-2.webp", w: 2560, h: 1664, at: [6.0, 7.6] },
        { src: W + "spacture-ai/sections/07-state-3.webp", w: 2560, h: 1664, at: [7.6, 9.2] },
        { src: W + "spacture-ai/sections/08-state-4.webp", w: 2560, h: 1664, at: [9.2, 11.2] },
        { src: W + "spacture-ai/sections/18-cta.webp", w: 2560, h: 1664, at: [11.2, 13.4] },
      ],
      cursor: [
        { t: 0, f: 0, x: 0.62, y: 0.86 },
        { t: 3.6, f: 0, x: 0.56, y: 0.78 },
        { t: 5.6, f: 1, x: 0.8, y: 0.66 },
        { t: 10.6, f: 4, x: 0.8, y: 0.66 },
        { t: 12.4, f: 5, x: 0.444, y: 0.611, click: 12.8 },
        { t: 13.4, f: 5, x: 0.444, y: 0.611 },
        { t: 14, f: 0, x: 0.62, y: 0.86 },
      ],
      cards: [
        {
          cls: "scene__card--meter", at: [4.6, 11.0],
          html: '<span class="scene__eyebrow"><span class="scene__dot scene__dot--alert"></span>Aisle 7 · Store #4</span><span class="scene__swap"><b data-show="4.6,9.4">38%</b><b data-show="9.4,11.2">94%</b></span><span class="scene__meta">Confidence</span><span class="scene__gauge"><i data-grow="4.8,9.6,0.38,0.94"></i></span>',
        },
      ],
    },

    "flex-academy": {
      tone: "light",
      frames: [
        { src: W + "flex-academy/sections/00-hero.webp", w: 2880, h: 1513, at: [0, 5.8] },
        { src: W + "flex-academy/sections/01-scale.webp", w: 2880, h: 1553, at: [5.8, 9.2] },
        { src: W + "flex-academy/sections/04-machine.webp", w: 2880, h: 2072, at: [9.2, 13.4], scroll: [9.8, 13.2] },
      ],
      cursor: [
        { t: 0, f: 0, x: 0.6, y: 0.62 },
        { t: 2.3, f: 0, x: 0.845, y: 0.064, click: 2.7 },
        { t: 5.2, f: 0, x: 0.78, y: 0.3 },
        { t: 8.2, f: 1, x: 0.62, y: 0.62 },
        { t: 12.4, f: 2, x: 0.7, y: 0.7, s: 1 },
        { t: 14, f: 0, x: 0.6, y: 0.62 },
      ],
      cards: [
        {
          cls: "scene__card--toast", at: [3.0, 5.6],
          html: '<span class="scene__tick" aria-hidden="true"></span><span><b>Seat saved</b><span class="scene__meta">Free webinar · see you there</span></span>',
        },
      ],
    },

    spatiallite: {
      tone: "dark",
      frames: [
        { src: W + "spatiallite/location.webp", w: 2000, h: 1125, at: [0, 2.6] },
        { src: W + "spatiallite/master-plan.webp", w: 1920, h: 1080, at: [2.6, 6.0] },
        { src: W + "spatiallite/phase-buildings.webp", w: 2000, h: 1125, at: [6.0, 9.0] },
        { src: W + "spatiallite/floor-unit.webp", w: 2000, h: 1125, at: [9.0, 12.0] },
        { src: W + "spatiallite/unit-plan.webp", w: 2000, h: 1125, at: [12.0, 13.4] },
      ],
      cursor: [
        { t: 0, f: 0, x: 0.75, y: 0.9 },
        { t: 2.2, f: 0, x: 0.52, y: 0.5 },
        { t: 3.6, f: 1, x: 0.36, y: 0.35, click: 3.9 },
        { t: 5.1, f: 1, x: 0.904, y: 0.331, click: 5.4 },
        { t: 7.6, f: 2, x: 0.46, y: 0.42, click: 8.0 },
        { t: 10.0, f: 3, x: 0.667, y: 0.465 },
        { t: 11.2, f: 3, x: 0.7275, y: 0.399, click: 11.5 },
        { t: 13.2, f: 4, x: 0.6, y: 0.6 },
        { t: 14, f: 0, x: 0.75, y: 0.9 },
      ],
      cards: [],
    },
  };

  /* ---------- geometry ---------- */
  // where a frame's image sits in the window's screen, in window widths:
  // wide images fill the height (cropped at the sides), tall ones fill the
  // width and scroll
  function fit(fr) {
    const r = fr.h / fr.w;
    if (r >= VIEW) return { s: 1, x: 0, over: r - VIEW };
    const s = VIEW / r;
    return { s, x: (1 - s) / 2, over: 0 };
  }
  // how far a frame has scrolled (0 to 1) at time t
  function scrolled(fr, t) {
    if (!fr.scroll) return 0;
    const [a, b] = fr.scroll;
    return Math.min(1, Math.max(0, (t - a) / (b - a)));
  }
  // a point on a frame's image, at time t, in window widths
  function point(sc, c) {
    const fr = sc.frames[c.f];
    const g = fit(fr);
    const sy = c.s != null ? c.s : scrolled(fr, c.t);
    return [g.x + c.x * g.s, -sy * g.over + c.y * (fr.h / fr.w) * g.s];
  }

  /* ---------- animation helpers ---------- */
  const EASE = "cubic-bezier(0.45, 0, 0.2, 1)";
  // keyframes from [time, props] pairs, held flat before the first and
  // after the last, on the shared clock
  function track(el, steps, easing = EASE) {
    const frames = steps.map(([t, props, e]) => ({ offset: Math.min(1, Math.max(0, t / D)), easing: e || easing, ...props }));
    if (frames[0].offset > 0) frames.unshift({ ...frames[0], offset: 0 });
    if (frames[frames.length - 1].offset < 1) frames.push({ ...frames[frames.length - 1], offset: 1 });
    return el.animate(frames, { duration: D * 1000, iterations: Infinity, fill: "both" });
  }
  // visible between a and b, fading over f seconds
  function windowed(el, a, b, f = 0.5, from = "translate(0, 0)", lift = "translate(0, 10px)") {
    return track(el, [
      [Math.max(0, a - 0.001), { opacity: 0, transform: lift }],
      [a, { opacity: 0, transform: lift }],
      [a + f, { opacity: 1, transform: from }],
      [b - f, { opacity: 1, transform: from }],
      [b, { opacity: 0, transform: lift }],
    ]);
  }
  const range = (s) => s.split(",").map(Number);

  /* ---------- building one ---------- */
  function build(name, host) {
    const sc = SCENES[name];
    if (!sc) return null;
    const root = document.createElement("span");
    root.className = `scene scene--${sc.tone}`;
    root.setAttribute("aria-hidden", "true");
    root.innerHTML = '<span class="scene__win"><span class="scene__view"></span></span>';
    const view = root.querySelector(".scene__view");
    const anims = [];
    const videos = [];

    // the screens, each crossfading in over the last
    const last = sc.frames.length - 1;
    sc.frames.forEach((fr, i) => {
      const g = fit(fr);
      const el = document.createElement(fr.video ? "video" : "img");
      el.className = "scene__frame";
      if (fr.video) {
        Object.assign(el, { muted: true, loop: true, playsInline: true, preload: "auto", poster: fr.src, src: fr.video });
        el.setAttribute("muted", "");
        el.setAttribute("playsinline", "");
        videos.push(el);
      } else {
        el.src = fr.src;
        el.decoding = "async";
        el.alt = "";
      }
      el.style.width = `${g.s * 100}cqw`;
      el.style.left = `${g.x * 100}cqw`;
      el.style.zIndex = i === 0 ? last + 1 : i;
      view.append(el);
      const [a, b] = fr.at;
      const top = (s) => `translateY(${-s * g.over * 100}cqw)`;
      if (i === 0) {
        // the first sits on top: it fades out once the next is in, and
        // fades back in over the last one as the loop closes, so the
        // restart is seamless
        anims.push(track(el, [[0, { opacity: 1 }], [b, { opacity: 1 }], [b + 0.6, { opacity: 0 }], [13.4, { opacity: 0 }], [14, { opacity: 1 }]]));
      } else {
        // the second lies under the first, so it's simply there; later
        // ones fade in over the one before
        const fade = i === 1 ? 0.01 : 0.6;
        anims.push(track(el, [[a - 0.001, { opacity: 0 }], [a, { opacity: 0 }], [a + fade, { opacity: 1 }],[Math.min(b + 0.7, 14), { opacity: 1 }], [Math.min(b + 0.701, 14), { opacity: i === last ? 1 : 0 }]]));
      }
      if (fr.scroll) {
        anims.push(track(el, [[fr.scroll[0], { transform: top(0) }], [fr.scroll[1], { transform: top(1) }], [b + 0.7, { transform: top(1) }], [b + 0.701, { transform: top(0) }]], "cubic-bezier(0.4, 0, 0.3, 1)"));
      }
    });

    // the cursor, and a ring where it clicks
    const cur = document.createElement("span");
    cur.className = "scene__cursor";
    cur.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 3.2v15.6c0 .5.6.8 1 .4l3.7-3.6 2.4 5.6c.2.4.6.6 1 .4l1.8-.8c.4-.2.6-.6.4-1l-2.4-5.5 5.2-.3c.5 0 .8-.6.4-1L6 2.8c-.4-.3-1 0-1 .4z"/></svg>';
    const ring = document.createElement("span");
    ring.className = "scene__ring";
    view.append(ring, cur);
    const steps = [];
    const rings = [];
    const at = (p) => `translate(${p[0] * 100}cqw, ${p[1] * 100}cqw)`;
    sc.cursor.forEach((c) => {
      const p = point(sc, c);
      steps.push([c.t, { transform: `${at(p)} scale(1)` }]);
      if (c.click != null) {
        steps.push([c.click - 0.12, { transform: `${at(p)} scale(1)` }]);
        steps.push([c.click, { transform: `${at(p)} scale(0.82)` }, "ease-out"]);
        steps.push([c.click + 0.18, { transform: `${at(p)} scale(1)` }]);
        rings.push([c.click - 0.001, { opacity: 0, transform: `${at(p)} scale(0.3)` }]);
        rings.push([c.click, { opacity: 0.9, transform: `${at(p)} scale(0.3)` }, "ease-out"]);
        rings.push([c.click + 0.55, { opacity: 0, transform: `${at(p)} scale(1.5)` }]);
      }
    });
    steps.sort((m, n) => m[0] - n[0]);
    anims.push(track(cur, steps));
    if (rings.length) anims.push(track(ring, [[0, { opacity: 0, transform: "scale(0)" }], ...rings], "linear"));

    // the cards beside the window, and what moves inside them
    sc.cards.forEach((c) => {
      const card = document.createElement("span");
      card.className = `scene__card ${c.cls}`;
      card.innerHTML = c.html;
      root.append(card);
      anims.push(windowed(card, c.at[0], c.at[1]));
      card.querySelectorAll("[data-type]").forEach((el) => {
        // typed out, a letter at a time
        const [a, b] = range(el.dataset.type);
        const n = el.textContent.length;
        anims.push(track(el, [[a, { clipPath: "inset(0 100% 0 0)" }, `steps(${n}, end)`], [b, { clipPath: "inset(0 0% 0 0)" }]], `steps(${n}, end)`));
      });
      card.querySelectorAll("[data-show]").forEach((el) => {
        const [a, b] = range(el.dataset.show);
        anims.push(windowed(el, a, b, 0.3, "translate(0, 0)", "translate(0, 6px)"));
      });
      card.querySelectorAll("[data-grow]").forEach((el) => {
        const [a, b, f, t] = range(el.dataset.grow);
        anims.push(track(el, [[a, { transform: `scaleX(${f})` }], [b, { transform: `scaleX(${t})` }]]));
      });
      card.querySelectorAll("[data-on]").forEach((el) => {
        const [a, b] = range(el.dataset.on);
        anims.push(track(el, [[a - 0.001, { opacity: 0.45 }], [a, { opacity: 0.45 }], [a + 0.3, { opacity: 1 }], [b - 0.2, { opacity: 1 }], [b, { opacity: 0.45 }]]));
      });
    });

    host.append(root);
    anims.forEach((a) => a.pause());
    // ready once the first screen can be drawn: until then the box keeps
    // its still picture, and the film fades in over it already moving
    const first = view.querySelector(".scene__frame");
    const ready = new Promise((resolve) => {
      if (!first) return resolve();
      if (first.tagName === "VIDEO") {
        if (first.readyState >= 2) return resolve();
        first.addEventListener("loadeddata", resolve, { once: true });
        first.addEventListener("error", resolve, { once: true });
      } else {
        (first.decode ? first.decode() : Promise.resolve()).then(resolve, resolve);
      }
    });
    let shown = false, want = false;
    return {
      play() {
        want = true;
        ready.then(() => {
          if (!want) return;
          if (!shown) { root.classList.add("is-on"); shown = true; }
          anims.forEach((a) => a.play());
          videos.forEach((v) => { const p = v.play(); if (p && p.catch) p.catch(() => {}); });
        });
      },
      pause() {
        want = false;
        anims.forEach((a) => a.pause());
        videos.forEach((v) => v.pause());
      },
    };
  }

  window.GSScenes = { build, has: (n) => n in SCENES };
})();
