// The little globe beside you in the footer (it opens the pins map,
// js/pins.js). A toy from your set, built and lit like you (one warm sun,
// a soft shadow on the floor; js/footer.js): a smooth matte globe, a muted
// sea and cream land drawn from the same coastlines as the pins map
// (js/world-land.js), tilted like a real one, on a small stand in the warm
// wood of your desk: a round foot, a short stem and a half ring. Come close
// and it gives one gentle spin. Still otherwise; with reduced motion it
// doesn't move. Without WebGL the button shows a flat drawing of it.
import * as THREE from "three";
import { LAND } from "./world-land.js";

const SEA = "#AFC4C3";
const LANDC = "#EFE4CD";
const WOOD = "#CDA982";
const WOOD_DARK = "#B8936A";

// the world, wrapped round the ball: an equirectangular picture
function worldTexture() {
  const W = 1024, H = 512;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const x = c.getContext("2d");
  x.fillStyle = SEA;
  x.fillRect(0, 0, W, H);
  // the land, cell by cell, then softened so the coasts aren't stepped
  const land = document.createElement("canvas");
  land.width = W;
  land.height = H;
  const l = land.getContext("2d");
  l.fillStyle = LANDC;
  const raw = atob(LAND.bits);
  const cw = (W / 360) * LAND.step, ch = (H / 180) * LAND.step;
  for (let r = 0; r < LAND.rows; r++) {
    const lat = LAND.top - r * LAND.step;
    const y = ((90 - lat) / 180) * H;
    for (let col = 0; col < LAND.cols; col++) {
      const i = r * LAND.cols + col;
      if ((raw.charCodeAt(i >> 3) >> (i & 7)) & 1) l.fillRect(col * cw, y, cw + 0.6, ch + 0.6);
    }
  }
  x.filter = "blur(1.4px)";
  x.drawImage(land, 0, 0);
  x.filter = "none";
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function initFootGlobe(button) {
  const canvas = button.querySelector("[data-pins-art]");
  if (!canvas) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  } catch (e) {
    return; // the flat drawing stays
  }
  button.classList.add("has-3d");
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // the footer's light: warm sun from the left, a soft fill
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight("#FFF6EC", "#C8A385", 1.6));
  const sun = new THREE.DirectionalLight("#FFF0DF", 2.3);
  sun.position.set(-3.5, 10, 11);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -2, right: 2, top: 3, bottom: -1, near: 1, far: 30 });
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 5;
  scene.add(sun);
  const fill = new THREE.DirectionalLight("#F5E6D6", 0.5);
  fill.position.set(6, 4, 4);
  scene.add(fill);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity: 0.12 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const wood = new THREE.MeshStandardMaterial({ color: WOOD, roughness: 0.62 });
  const woodDark = new THREE.MeshStandardMaterial({ color: WOOD_DARK, roughness: 0.62 });
  const shadowed = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };

  // the stand: a round foot with a soft edge, a short stem
  const R = 0.62, CY = 1.12;
  const foot = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.46, 0.12, 40), woodDark));
  foot.position.y = 0.06;
  const footTop = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.4, 0.05, 40), wood));
  footTop.position.y = 0.145;
  const stem = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, CY - R - 0.02, 20), wood));
  stem.position.y = (CY - R + 0.15) / 2 + 0.02;
  scene.add(foot, footTop, stem);

  // the globe and its half ring share the tilt
  const tilt = new THREE.Group();
  tilt.position.y = CY;
  tilt.rotation.z = -0.41; // about 23.5°
  scene.add(tilt);
  const ball = shadowed(new THREE.Mesh(new THREE.SphereGeometry(R, 64, 48), new THREE.MeshStandardMaterial({ map: worldTexture(), roughness: 0.55 })));
  tilt.add(ball);
  const ring = shadowed(new THREE.Mesh(new THREE.TorusGeometry(R + 0.07, 0.03, 14, 64, Math.PI), wood));
  ring.rotation.z = Math.PI / 2; // a half ring from the north pole round the left side to the south
  tilt.add(ring);
  const caps = [1, -1].map((s) => { const m = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), woodDark)); m.position.y = s * (R + 0.07); tilt.add(m); return m; });

  // India turned just into view
  const HOME = -1.35 - Math.PI / 2;
  ball.rotation.y = HOME;

  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100);
  camera.position.set(0.3, 1.7, 7.4);
  camera.lookAt(0, 0.95, 0);

  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  // come close: one gentle spin that slows to a stop
  let raf = 0, t0 = 0, from = HOME;
  const SPIN = 1.6; // seconds
  function frame(now) {
    raf = 0;
    const u = Math.min(1, (now - t0) / (SPIN * 1000));
    ball.rotation.y = from + (1 - Math.pow(1 - u, 3)) * Math.PI * 2;
    renderer.render(scene, camera);
    if (u < 1) raf = requestAnimationFrame(frame);
  }
  const spin = () => {
    if (reduce.matches || raf) return;
    from = ball.rotation.y % (Math.PI * 2);
    t0 = performance.now();
    raf = requestAnimationFrame(frame);
  };
  button.addEventListener("pointerenter", spin);
  button.addEventListener("focus", () => button.matches(":focus-visible") && spin());
  addEventListener("resize", size);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { io.disconnect(); size(); } }, { rootMargin: "300px 0px" });
    io.observe(button);
  } else size();
}
