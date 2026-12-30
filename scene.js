// The 3D street on the home page. Everything is built from simple shapes, so there are no big files to load.
// It stops drawing when you can't see it, and it stands still for people who asked for less motion.
const LINES_ON_SIGN = ["Barya lang po sa umaga", "Bawal sumabit ang bug", "Basta driver, nagko-commit", "Sabit now, debug later", "Bug mo, sagot mo", "Tulog muna bago deploy", "Full na po, may queue"];
const Street = (() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const C = { sky: 0xffe3d3, sun: 0xfff4e6, far: 0xc3cfe6, near: 0x9db3d9, ground: 0xf1c9b2, road: 0x3b4668, dash: 0xfff4e6, chrome: 0xe4eaf4, navy: 0x1c2747, glass: 0x33416b, wood: 0xb98a75, leaf: 0x5f86a8, leaf2: 0x7fa3c2, wall: 0xfff1e8, roof: 0xe99a80, peach: 0xffb596 };
  let box, view, cam, world, jeep, paint, sign, plate, wheels = [], movers = [], seen = false, frame = 0, last = 0, speed = 1, want = 1, turn = 0, wantTurn = 0, hop = 0, line = 0, begun = false;

  const mat = (c, more) => new THREE.MeshLambertMaterial({ color: c, ...more });
  function put(parent, shape, material, x, y, z, rx = 0, ry = 0, rz = 0) { const m = new THREE.Mesh(shape, material); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); parent.add(m); return m; }
  const cube = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  function board(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return { c, t, g: c.getContext("2d") }; }
  function write(b, text, back, ink) {
    const { g, c, t } = b; g.fillStyle = back; g.fillRect(0, 0, c.width, c.height);
    let size = c.height * .62; const font = () => { g.font = `${size}px Bungee, Impact, sans-serif`; }; font();
    while (g.measureText(text).width > c.width * .9 && size > 10) { size -= 2; font(); }
    g.fillStyle = ink; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, c.width / 2, c.height * .53); t.needsUpdate = true;
  }

  function buildJeep() {
    const g = new THREE.Group(), chrome = new THREE.MeshPhongMaterial({ color: C.chrome, specular: 0xffffff, shininess: 90 }), navy = mat(C.navy), glass = mat(C.glass);
    paint = mat(0x7fb2ea);
    put(g, cube(6.4, .25, 2.3), navy, -.2, .72, 0);
    put(g, cube(4.6, 1.05, 2.3), paint, -1.1, 1.35, 0);
    put(g, cube(4.64, .16, 2.36), chrome, -1.1, 1.92, 0); put(g, cube(4.64, .1, 2.36), chrome, -1.1, .9, 0);
    for (const x of [-3.35, -2.3, -1.25, -.2, .85, 1.35]) for (const z of [-1.08, 1.08]) put(g, cube(.13, 1, .13), chrome, x, 2.45, z);
    put(g, cube(5.3, .2, 2.5), paint, -.95, 3.02, 0); put(g, cube(5, .14, 2.2), chrome, -.95, 3.18, 0);
    for (const z of [-.95, .95]) put(g, cube(4.4, .08, .08), chrome, -1.2, 3.5, z);
    for (const x of [-3.3, -1.9, -.5, .9]) for (const z of [-.95, .95]) put(g, cube(.07, .34, .07), chrome, x, 3.36, z);
    [[-2.9, 0xffcfb8], [-1.9, 0xc3cfe6], [-.9, 0xfff1e8]].forEach(([x, c]) => put(g, cube(.8, .42, 1.1), mat(c), x, 3.46, 0));
    const skins = [0xd9a06b, 0xa9693c, 0xf0c8a0, 0x8a5533], shirts = [0xffb596, 0xffffff, 0xc7b8ea, 0x9fd0e6];
    [-2.85, -1.8, -.75].forEach((x, i) => { put(g, new THREE.SphereGeometry(.27, 14, 10), mat(skins[i]), x, 2.42, .62); put(g, new THREE.SphereGeometry(.285, 14, 8, 0, 6.3, 0, 1.5), navy, x, 2.47, .6); put(g, cube(.5, .5, .4), mat(shirts[i]), x, 1.98, .62); });
    put(g, new THREE.SphereGeometry(.28, 14, 10), mat(skins[1]), .45, 2.42, .45); put(g, new THREE.CylinderGeometry(.3, .3, .16, 14), mat(C.peach), .47, 2.64, .45); put(g, cube(.4, .05, .3), mat(C.peach), .72, 2.58, .45);
    put(g, cube(.06, .95, 2.1), glass, 1.34, 2.42, 0, 0, 0, .12);
    put(g, cube(1.75, .85, 1.7), paint, 2.15, 1.32, 0); put(g, cube(1.7, .1, 1.3), chrome, 2.15, 1.79, 0);
    put(g, cube(.12, .95, 1.6), chrome, 3.08, 1.3, 0); for (let i = -3; i <= 3; i++) put(g, cube(.05, .72, .08), navy, 3.15, 1.32, i * .19);
    for (const z of [-.98, .98]) { put(g, new THREE.CylinderGeometry(.25, .25, .22, 18), chrome, 3.08, 1.45, z, 0, 0, Math.PI / 2); put(g, new THREE.CylinderGeometry(.19, .19, .05, 18), mat(0xfff6df, { emissive: 0xffe2b0, emissiveIntensity: .7 }), 3.2, 1.45, z, 0, 0, Math.PI / 2); put(g, cube(1.5, .12, .5), paint, 2.35, 1.12, z * 1.05); }
    put(g, cube(.22, .24, 2.6), chrome, 3.35, .72, 0);
    // The little horse on the hood, like the ones on classic jeepneys
    const horse = new THREE.Group(); put(horse, cube(.42, .16, .12), chrome, 0, .3, 0); put(horse, cube(.13, .3, .11), chrome, .2, .45, 0, 0, 0, -.45); put(horse, cube(.24, .1, .1), chrome, .34, .58, 0, 0, 0, -.3); put(horse, cube(.05, .28, .05), chrome, -.15, .12, 0); put(horse, cube(.05, .28, .05), chrome, .15, .14, 0, 0, 0, .5); put(horse, cube(.2, .05, .05), chrome, -.28, .32, 0, 0, 0, .6);
    horse.position.set(2.5, 1.82, 0); g.add(horse);
    sign = board(1024, 200); put(g, cube(.16, .56, 2.6), navy, 1.62, 3.42, 0); put(g, new THREE.PlaneGeometry(2.5, .48), new THREE.MeshBasicMaterial({ map: sign.t }), 1.71, 3.42, 0, 0, Math.PI / 2);
    plate = board(1024, 160); for (const [z, r] of [[1.17, 0], [-1.17, Math.PI]]) put(g, new THREE.PlaneGeometry(4.2, .66), new THREE.MeshBasicMaterial({ map: plate.t }), -1.1, 1.4, z, 0, r);
    wheels = []; for (const x of [-2.4, 2.35]) for (const z of [-1.05, 1.05]) { const w = new THREE.Group(); put(w, new THREE.CylinderGeometry(.56, .56, .36, 24), mat(0x232b45), 0, 0, 0, Math.PI / 2); put(w, new THREE.CylinderGeometry(.3, .3, .38, 16), chrome, 0, 0, 0, Math.PI / 2); for (const a of [0, 1.05, 2.1]) put(w, cube(.5, .07, .4), navy, 0, 0, 0, 0, 0, a); w.position.set(x, .56, z); g.add(w); wheels.push(w); }
    put(g, new THREE.CircleGeometry(3.6, 32), new THREE.MeshBasicMaterial({ color: 0x141b33, transparent: true, opacity: .22 }), 0, .02, 0, -Math.PI / 2).scale.set(1.15, .52, 1);
    return g;
  }

  function tree() { const g = new THREE.Group(); put(g, new THREE.CylinderGeometry(.09, .17, 3.6, 7), mat(C.wood), 0, 1.8, 0, 0, 0, .08); for (let i = 0; i < 7; i++) { const a = i * .9, p = new THREE.Group(); put(p, new THREE.ConeGeometry(.2, 1.7, 4), mat(i % 2 ? C.leaf : C.leaf2), .75, -.12, 0, 0, 0, -1.8); p.position.set(-.15, 3.6, 0); p.rotation.y = a; g.add(p); } return g; }
  function store(name, wall) {
    const g = new THREE.Group(); put(g, cube(3.6, 2.4, 2.2), mat(wall), 0, 1.2, 0); put(g, cube(4.1, .16, 2.9), mat(C.roof), 0, 2.55, .15, .1);
    put(g, cube(2.4, 1, .1), mat(C.glass), 0, 1.35, 1.1); for (let i = -4; i <= 4; i++) put(g, cube(.04, 1, .05), mat(C.chrome), i * .28, 1.35, 1.18); put(g, cube(2.7, .1, .5), mat(C.wood), 0, .82, 1.3);
    const b = board(512, 110); write(b, name, "#fffaf6", "#1c2747"); put(g, new THREE.PlaneGeometry(3, .62), new THREE.MeshBasicMaterial({ map: b.t }), 0, 3.02, 1.2); put(g, cube(3.1, .72, .08), mat(C.navy), 0, 3.02, 1.14); return g;
  }
  function post() { const g = new THREE.Group(), m = mat(0x8d97b5); put(g, cube(.16, 5.4, .16), m, 0, 2.7, 0); put(g, cube(1.5, .12, .12), m, 0, 4.9, 0); for (const y of [4.95, 4.75, 4.5]) put(g, cube(9.1, .025, .025), mat(0x5d688c), 4.5, y, 0); return g; }

  function build() {
    view = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    view.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); box.replaceChildren(view.domElement); view.domElement.setAttribute("aria-hidden", "true");
    world = new THREE.Scene(); world.fog = new THREE.Fog(C.sky, 22, 60); cam = new THREE.PerspectiveCamera(30, 1, .1, 120);
    world.add(new THREE.HemisphereLight(0xffffff, 0xe8b9a4, 2)); const sun = new THREE.DirectionalLight(0xfff0e0, 2); sun.position.set(6, 9, 10); world.add(sun);
    put(world, new THREE.PlaneGeometry(140, 60), mat(C.ground), 0, -.02, -12, -Math.PI / 2); put(world, new THREE.PlaneGeometry(140, 6.4), mat(C.road), 0, 0, .3, -Math.PI / 2); put(world, cube(140, .16, .7), mat(0xdcc7c2), 0, .08, -3.2);
    put(world, new THREE.CircleGeometry(4.2, 48), new THREE.MeshBasicMaterial({ color: C.sun, fog: false }), 6, 8.2, -50);
    // Mayon, far away
    put(world, new THREE.CylinderGeometry(.7, 13, 11, 40, 1, true), new THREE.MeshBasicMaterial({ color: C.far, fog: false }), -7, 5, -44); put(world, new THREE.CylinderGeometry(1, 10, 5, 30, 1, true), new THREE.MeshBasicMaterial({ color: 0xd3dbec, fog: false }), 15, 2, -46);
    movers = []; const add = (o, x, z, span) => { o.position.set(x, 0, z); world.add(o); movers.push({ o, span }); };
    for (let i = 0; i < 14; i++) add(put(new THREE.Group(), cube(1.3, .02, .13), new THREE.MeshBasicMaterial({ color: C.dash }), 0, .02, 1.5), i * 3 - 21, 1.5, 42);
    [["Aling Nena Store", C.wall], ["Bug-asan ni Mang Tony", 0xdfe7f5], ["Console Log-Log-an", 0xffe0d0]].forEach(([n, w], i) => add(store(n, w), i * 15 - 15, -5.6, 45));
    for (let i = 0; i < 6; i++) add(tree(), i * 7.5 - 19 + (i % 2), -7.6 - (i % 3), 45); for (let i = 0; i < 5; i++) add(post(), i * 9 - 18, -3.9, 45);
    jeep = buildJeep(); world.add(jeep);
  }

  function size() { const w = box.clientWidth, h = box.clientHeight; if (!w || !h || !view) return; view.setSize(w, h); cam.aspect = w / h; const far = cam.aspect < 1.25 ? 20 : 17; cam.position.set(far * .52, 4.6, far * .88); cam.lookAt(0, 2.2, 0); cam.updateProjectionMatrix(); draw(); }
  const draw = () => view.render(world, cam);
  function step(t) {
    frame = 0; if (!seen || document.hidden || still.matches) return;
    const dt = Math.min((t - last) / 1000, .05); last = t; speed += (want - speed) * dt * 2.5; turn += (wantTurn - turn) * dt * 5; hop = Math.max(0, hop - dt * 2);
    const go = dt * 3.4 * speed; for (const m of movers) { m.o.position.x -= go; if (m.o.position.x < -m.span / 2) m.o.position.x += m.span; }
    for (const w of wheels) w.rotation.z -= go / .56; jeep.rotation.y = turn; jeep.position.y = Math.abs(Math.sin(t / 110)) * .025 * speed + Math.sin(hop * Math.PI) * .45; jeep.rotation.z = Math.sin(t / 400) * .006;
    draw(); frame = requestAnimationFrame(step);
  }
  const wake = () => { if (view && !frame && seen && !document.hidden && !still.matches) { last = performance.now(); frame = requestAnimationFrame(step); } };

  function horn() {
    line = (line + 1) % LINES_ON_SIGN.length; hop = 1; sayOn(LINES_ON_SIGN[line]); wake(); if (still.matches && view) draw();
    try { const a = Street.sound || (Street.sound = new AudioContext()), out = a.createGain(); a.resume(); out.gain.value = .05; out.connect(a.destination); [[0, 440], [.16, 554], [.32, 440], [.42, 659]].forEach(([at, f]) => { const o = a.createOscillator(); o.type = "square"; o.frequency.value = f; o.connect(out); o.start(a.currentTime + at); o.stop(a.currentTime + at + .1); }); } catch { /* no sound here */ }
  }
  function sayOn(text) { el("sign-line").textContent = text; if (sign) write(sign, text, "#fffaf6", "#1c2747"); }
  function color(hex) { if (paint) { paint.color.set(hex); write(plate, "KODISKARTE", hex, "#1c2747"); if (still.matches || !frame) draw(); } }

  async function start() {
    box = el("street"); if (begun) return; begun = true;
    sayOn(LINES_ON_SIGN[0]); el("horn").onclick = horn;
    try {
      await new Promise((ok, no) => { const s = make("script"); s.src = "vendor/three.js"; s.onload = ok; s.onerror = no; document.body.append(s); });
      try { await document.fonts.load("40px Bungee"); } catch { /* the backup font is fine */ }
      build();
    } catch { box.classList.add("flat"); box.innerHTML = jeepSvg(); return; } // Old phones: a flat jeepney
    sayOn(LINES_ON_SIGN[line]); size(); color(look("jeep")[1]); box.classList.add("ready");
    new ResizeObserver(size).observe(box); new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(box);
    document.addEventListener("visibilitychange", wake); still.addEventListener("change", () => { draw(); wake(); });
    let from = null, moved = 0;
    box.onpointerdown = (e) => { from = e.clientX; moved = 0; box.setPointerCapture(e.pointerId); };
    box.onpointermove = (e) => { if (from === null) return; moved += Math.abs(e.movementX); wantTurn = (e.clientX - from) / 90; if (still.matches) { jeep.rotation.y = wantTurn; draw(); } };
    box.onpointerup = box.onpointercancel = () => { if (from !== null && moved < 6) horn(); from = null; wantTurn = 0; if (still.matches) { jeep.rotation.y = 0; draw(); } };
    for (const [on, s] of [["pointerenter", 2.6], ["pointerleave", 1], ["focus", 2.6], ["blur", 1]]) el("play").addEventListener(on, () => { want = s; });
  }
  return { start, color };
})();
