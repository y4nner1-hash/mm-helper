// Maskot MM UNIKU 3D (prosedural, tanpa file model). Dibundel dengan esbuild.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshStandardMaterial, MeshBasicMaterial,
  SphereGeometry, CylinderGeometry, BoxGeometry, LatheGeometry, CapsuleGeometry, TorusGeometry,
  PlaneGeometry, ConeGeometry, CanvasTexture, Vector2, HemisphereLight, DirectionalLight,
  AmbientLight, Color, BufferGeometry, Float32BufferAttribute, Points, PointsMaterial,
  ACESFilmicToneMapping, SRGBColorSpace, AdditiveBlending, MathUtils, Vector3
} from 'three';

const GOLD = 0xC9A23F, CHAR = 0x1E1A16, SKIN = 0xF1C9A2, HAIR = 0x17130F;

function mat(color, o = {}) { return new MeshStandardMaterial({ color, roughness: 0.6, metalness: 0, ...o }); }

function labelTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#C9A23F'; g.font = '900 46px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('MM', 64, 34);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}

function buildMascot(opt = {}) {
  const root = new Group();
  const mGown = mat(CHAR, { roughness: 0.75 });
  const mGold = mat(GOLD, { metalness: 0.55, roughness: 0.35 });
  const mSkin = mat(SKIN, { roughness: 0.7 });
  const mHair = mat(HAIR, { roughness: 0.55 });
  const mBlack = mat(0x0f0d0b, { roughness: 0.4 });
  const mShoe = mat(0x0c0b0a, { roughness: 0.2, metalness: 0.1 });
  const mWhite = mat(0xF7F2E6, { roughness: 0.8 });

  // Kaki + sepatu (pivot di pinggul agar bisa berjalan)
  const legs = [];
  for (const s of [-1, 1]) {
    const hip = new Group(); hip.position.set(0.15 * s, 0.46, 0); root.add(hip);
    const leg = new Mesh(new CylinderGeometry(0.12, 0.12, 0.42, 12), mGown);
    leg.position.y = -0.21; hip.add(leg);
    const shoe = new Mesh(new SphereGeometry(0.15, 16, 12), mShoe);
    shoe.scale.set(1, 0.6, 1.5); shoe.position.set(0, -0.4, 0.06); hip.add(shoe);
    legs.push(hip);
  }

  // Toga (badan) – lathe melebar ke bawah
  const prof = [];
  const pts = [[0.0, 0.38], [0.5, 0.36], [0.56, 0.5], [0.5, 0.8], [0.42, 1.15], [0.34, 1.42], [0.2, 1.52], [0.0, 1.53]];
  for (const [r, y] of pts) prof.push(new Vector2(r, y));
  const body = new Group(); root.add(body);
  const gown = new Mesh(new LatheGeometry(prof, 32), mGown); body.add(gown);

  // Selempang emas (dua pita di depan)
  for (const s of [-1, 1]) {
    const band = new Mesh(new BoxGeometry(0.11, 1.08, 0.03), mGold);
    band.position.set(0.16 * s, 0.95, 0.44); band.rotation.set(-0.18, 0, 0.1 * s); body.add(band);
  }
  // Kerah putih + leher
  const collar = new Mesh(new TorusGeometry(0.17, 0.05, 8, 20), mWhite);
  collar.rotation.x = Math.PI / 2; collar.position.y = 1.53; body.add(collar);
  // Lambang MM di dada
  const emb = new Mesh(new PlaneGeometry(0.3, 0.15), new MeshBasicMaterial({ map: labelTexture(), transparent: true }));
  emb.position.set(0, 1.2, 0.445); emb.rotation.x = -0.26; body.add(emb);

  // Lengan (bahu sebagai pivot)
  function arm(s) {
    const pivot = new Group(); pivot.position.set(0.36 * s, 1.4, 0);
    const sleeve = new Mesh(new CylinderGeometry(0.1, 0.19, 0.62, 14, 1, true), mGown);
    sleeve.material.side = 2; sleeve.position.y = -0.31; pivot.add(sleeve);
    const cuff = new Mesh(new TorusGeometry(0.17, 0.03, 8, 20), mGold);
    cuff.rotation.x = Math.PI / 2; cuff.position.y = -0.6; pivot.add(cuff);
    const hand = new Mesh(new SphereGeometry(0.1, 16, 12), mSkin);
    hand.position.y = -0.7; pivot.add(hand);
    pivot.rotation.z = 0.28 * s;
    body.add(pivot); return { pivot, hand };
  }
  const L = arm(-1), R = arm(1);
  // Gulungan ijazah di tangan kanan
  const scroll = new Group();
  const paper = new Mesh(new CylinderGeometry(0.05, 0.05, 0.42, 12), mWhite);
  paper.rotation.z = Math.PI / 2; scroll.add(paper);
  const rib = new Mesh(new TorusGeometry(0.055, 0.015, 6, 14), mat(0xA8322B));
  rib.rotation.y = Math.PI / 2; scroll.add(rib);
  scroll.position.set(0, -0.74, 0.05); scroll.rotation.y = 0.6; R.pivot.add(scroll);

  // Kepala
  const head = new Group(); head.position.y = 1.58; body.add(head);
  const face = new Mesh(new SphereGeometry(0.42, 32, 24), mSkin);
  face.scale.set(1, 1.06, 0.98); face.position.y = 0.4; head.add(face);
  for (const s of [-1, 1]) {
    const ear = new Mesh(new SphereGeometry(0.08, 12, 10), mSkin);
    ear.scale.set(0.6, 1, 0.8); ear.position.set(0.41 * s, 0.38, -0.02); head.add(ear);
  }
  // Rambut pendek berjambul (mengikuti foto maskot): cangkang + jumputan runcing, wajah tetap kosong
  const hairG = new Group(); hairG.position.y = 0.4; hairG.scale.set(1, 1.06, 0.98); head.add(hairG);
  const top = new Mesh(new SphereGeometry(0.445, 32, 14, 0, Math.PI * 2, 0, 0.95), mHair); hairG.add(top);
  const back = new Mesh(new SphereGeometry(0.44, 40, 18, Math.PI / 2 + 0.62, Math.PI * 2 - 1.24, 0, 1.4), mHair); hairG.add(back);
  const nape = new Mesh(new SphereGeometry(0.435, 24, 10, Math.PI / 2 + 2.2, Math.PI * 2 - 4.4, 1.3, 0.55), mHair); hairG.add(nape);
  const spikeGeo = new ConeGeometry(0.075, 0.24, 6);
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const up = new Vector3(0, 1, 0);
  function tuft(phi, theta, len, tiltF, tiltD) {
    const n = new Vector3(-Math.cos(phi) * Math.sin(theta), Math.cos(theta), Math.sin(phi) * Math.sin(theta));
    const m = new Mesh(spikeGeo, mHair);
    const dir = n.clone().add(new Vector3(0, -tiltD, tiltF)).normalize();
    m.quaternion.setFromUnitVectors(up, dir);
    m.scale.set(1, len, 0.7);
    m.position.copy(n.clone().multiplyScalar(0.43)).add(dir.clone().multiplyScalar(0.1 * len));
    hairG.add(m);
  }
  // poni berjambul di dahi (jatuh ke depan, tidak menutup wajah)
  for (let i = 0; i < 11; i++) {
    const phi = Math.PI / 2 - 0.95 + i * 0.19 + (rnd() - 0.5) * 0.08;
    tuft(phi, 0.78 + (rnd() - 0.5) * 0.12, 0.8 + rnd() * 0.5, 0.25, 0.55);
  }
  // cambang: patahkan garis rambut di pelipis
  for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) tuft(Math.PI / 2 + sd * (0.6 + rnd() * 0.12), 0.95 + i * 0.12, 0.5 + rnd() * 0.25, 0.1, 1.2);
  // jambul atas & samping
  for (let i = 0; i < 16; i++) tuft(rnd() * Math.PI * 2, 0.35 + rnd() * 0.45, 0.7 + rnd() * 0.6, 0, -0.2);
  for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) {
    const phi = (sd > 0 ? 0 : Math.PI) + (rnd() - 0.5) * 0.9;
    tuft(phi, 1.05 + rnd() * 0.25, 0.55 + rnd() * 0.3, -0.1, 0.9);
  }
  // Topi wisuda
  const cap = new Group(); cap.position.y = 0.9; cap.rotation.z = -0.08; head.add(cap);
  const crown = new Mesh(new CylinderGeometry(0.34, 0.37, 0.18, 24), mBlack); cap.add(crown);
  const board = new Mesh(new BoxGeometry(1.0, 0.05, 1.0), mBlack);
  board.position.y = 0.11; board.rotation.y = Math.PI / 4; cap.add(board);
  const btn = new Mesh(new SphereGeometry(0.04, 10, 8), mGold); btn.position.y = 0.15; cap.add(btn);
  const tassel = new Group(); tassel.position.set(0, 0.14, 0); cap.add(tassel);
  const cord = new Mesh(new CylinderGeometry(0.012, 0.012, 0.66, 6), mGold);
  cord.rotation.z = Math.PI / 2; cord.position.x = -0.33; tassel.add(cord);
  const hang = new Group(); hang.position.x = -0.66; tassel.add(hang);
  const tip = new Mesh(new ConeGeometry(0.055, 0.26, 12), mGold); tip.position.y = -0.14; hang.add(tip);

  // Headset (mode help desk): bando di belakang topi, dua bantalan telinga, mikrofon
  if (opt.headset) {
    const hs = new Group(); head.add(hs);
    const band = new Mesh(new TorusGeometry(0.52, 0.035, 8, 28, Math.PI), mBlack);
    band.position.set(0, 0.4, -0.08); band.rotation.x = -0.35; hs.add(band);
    for (const s of [-1, 1]) {
      const cup = new Mesh(new CylinderGeometry(0.14, 0.14, 0.1, 20), mBlack);
      cup.rotation.z = Math.PI / 2; cup.position.set(0.52 * s, 0.38, -0.02); hs.add(cup);
      const ring = new Mesh(new TorusGeometry(0.11, 0.02, 6, 20), mGold);
      ring.rotation.y = Math.PI / 2; ring.position.set(0.575 * s, 0.38, -0.02); hs.add(ring);
    }
    const a = new Vector3(-0.55, 0.34, 0.04), b = new Vector3(-0.2, 0.17, 0.4);
    const dir = b.clone().sub(a);
    const boom = new Mesh(new CylinderGeometry(0.016, 0.016, dir.length(), 6), mBlack);
    boom.position.copy(a.clone().add(b).multiplyScalar(0.5));
    boom.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dir.normalize()); hs.add(boom);
    const mic = new Mesh(new SphereGeometry(0.04, 10, 8), mBlack);
    mic.position.copy(b); hs.add(mic);
  }
  return { root, body, head, L, R, hang, legs };
}

function sparkles(n) {
  const g = new BufferGeometry(); const p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - 0.5) * 6; p[i * 3 + 1] = Math.random() * 4; p[i * 3 + 2] = (Math.random() - 0.5) * 3 - 0.5; }
  g.setAttribute('position', new Float32BufferAttribute(p, 3));
  const m = new PointsMaterial({ color: 0xE9C76A, size: 0.05, transparent: true, opacity: 0.9, blending: AdditiveBlending, depthWrite: false });
  return new Points(g, m);
}

const MODES = {
  pagi:  { sky: 0xFFF4DA, ground: 0x8A6A1F, hemi: 1.1, key: 0xFFF1D6, keyI: 2.2, rim: 0xC9A23F, rimI: 1.2, spark: false },
  senja: { sky: 0xF3B66A, ground: 0x3A2A18, hemi: 0.8, key: 0xFFB866, keyI: 2.4, rim: 0xFF8A3D, rimI: 1.8, spark: false },
  malam: { sky: 0x4A5578, ground: 0x120F0B, hemi: 0.45, key: 0xBFD0FF, keyI: 1.1, rim: 0xC9A23F, rimI: 2.6, spark: true }
};

export function mount(stage, opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  const small = Math.min(innerWidth, innerHeight) < 700;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 2));
  renderer.toneMapping = ACESFilmicToneMapping; renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const cam = new PerspectiveCamera(30, 1, 0.1, 50); cam.position.set(0, 1.5, 7.2); cam.lookAt(0, 1.25, 0);
  const hemi = new HemisphereLight(0xffffff, 0x333333, 1); scene.add(hemi);
  const amb = new AmbientLight(0xffffff, 0.15); scene.add(amb);
  const key = new DirectionalLight(0xffffff, 2); key.position.set(2.5, 4, 4); scene.add(key);
  const rim = new DirectionalLight(GOLD, 1.5); rim.position.set(-3, 2.5, -3); scene.add(rim);

  const M = buildMascot({ headset: !!opts.headset }); scene.add(M.root);
  // Bayangan kontak murah (gradien radial)
  const sc = document.createElement('canvas'); sc.width = sc.height = 64;
  const sg = sc.getContext('2d'); const gr = sg.createRadialGradient(32, 32, 2, 32, 32, 32);
  gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); sg.fillStyle = gr; sg.fillRect(0, 0, 64, 64);
  const shadow = new Mesh(new PlaneGeometry(1.6, 1.6), new MeshBasicMaterial({ map: new CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.005; scene.add(shadow);
  const spark = sparkles(small ? 60 : 120); scene.add(spark);

  function setMode(name) {
    const m = MODES[name] || MODES.pagi;
    hemi.color.set(m.sky); hemi.groundColor.set(m.ground); hemi.intensity = m.hemi;
    key.color.set(m.key); key.intensity = m.keyI; rim.color.set(m.rim); rim.intensity = m.rimI;
    spark.visible = m.spark;
    stage.dataset.mode = name;
  }
  setMode(opts.mode || 'pagi');

  // Masukan: kursor (desktop), sentuh/seret (ponsel), giroskop (Android, tanpa izin)
  const target = { x: 0, y: 0 }, look = { x: 0, y: 0 };
  function aim(cx, cy) {
    const r = stage.getBoundingClientRect();
    const mx = r.left + r.width / 2, my = r.top + r.height * 0.35;
    target.x = MathUtils.clamp((cx - mx) / (innerWidth * 0.45), -1, 1);
    target.y = MathUtils.clamp((cy - my) / (innerHeight * 0.5), -1, 1);
  }
  const onMove = e => aim(e.clientX, e.clientY);
  addEventListener('pointermove', onMove, { passive: true });
  const onOri = e => { if (e.gamma == null) return; target.x = MathUtils.clamp(e.gamma / 30, -1, 1); target.y = MathUtils.clamp((e.beta - 45) / 40, -1, 1); };
  if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== 'function') addEventListener('deviceorientation', onOri, { passive: true });

  let wave = 0, hop = 0, walking = 0, walkOn = false, yawOverride = null, yaw = 0;
  canvas.addEventListener('pointerdown', () => { wave = 1; hop = 1; if (opts.onTap) opts.onTap(); });

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h;
    cam.position.z = w / h < 0.8 ? 8.6 : 7.2; cam.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(stage);
  stage.appendChild(canvas); resize();

  let visible = true, raf = 0, last = performance.now(), t = 0;
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf) loop(); }, { threshold: 0.01 });
  io.observe(stage);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !raf) loop(); });

  function loop() {
    if (!visible || document.hidden) { raf = 0; return; }
    raf = requestAnimationFrame(loop);
    const now = performance.now(); const dt = Math.min((now - last) / 1000, 0.05); last = now; t += dt;
    const k = 1 - Math.pow(0.002, dt);
    look.x += (target.x - look.x) * k; look.y += (target.y - look.y) * k;
    M.head.rotation.y = look.x * 0.75; M.head.rotation.x = look.y * 0.35;
    M.body.rotation.y = look.x * 0.3;
    const yawT = yawOverride == null ? look.x * 0.15 : yawOverride;
    yaw += (yawT - yaw) * k; M.root.rotation.y = yaw;
    walking += ((walkOn ? 1 : 0) - walking) * k * 1.5;
    const step = Math.sin(t * 9) * 0.55 * walking;
    M.legs[0].rotation.x = step; M.legs[1].rotation.x = -step;
    // napas + loncat
    hop = Math.max(0, hop - dt * 1.8);
    M.root.position.y = Math.sin(t * 2) * 0.015 + Math.sin(hop * Math.PI) * 0.25 + Math.abs(Math.sin(t * 9)) * 0.06 * walking;
    M.body.scale.y = 1 + Math.sin(t * 2) * 0.008;
    // lengan: kiri santai, kanan melambai bila disentuh, sebaliknya mengangkat gulungan sesekali
    wave = Math.max(0, wave - dt * 0.55);
    const wv = wave > 0 ? Math.sin(t * 14) * 0.35 * Math.min(1, wave * 3) : 0;
    const lift = wave > 0 ? 2.6 : 0.35 + Math.max(0, Math.sin(t * 0.7)) * 0.25;
    M.R.pivot.rotation.z = MathUtils.lerp(M.R.pivot.rotation.z, lift + wv, k * 1.5);
    M.L.pivot.rotation.z = -0.28 - Math.sin(t * 2) * 0.03;
    M.L.pivot.rotation.x = look.y * -0.2 - step * 0.6;
    if (walking > 0.05 && wave <= 0) M.R.pivot.rotation.x = step * 0.6; else M.R.pivot.rotation.x *= 0.9;
    // jumbai topi bergoyang
    M.hang.rotation.z = -look.x * 0.5 + Math.sin(t * 3) * 0.06;
    M.hang.rotation.x = look.y * 0.3;
    if (spark.visible) { const a = spark.geometry.attributes.position; for (let i = 0; i < a.count; i++) { let y = a.getY(i) + dt * 0.18; if (y > 4) y = 0; a.setY(i, y); } a.needsUpdate = true; }
    renderer.render(scene, cam);
  }
  loop();

  return { setMode,
    wave() { wave = 1; hop = 1; },
    walk(on) { walkOn = !!on; },
    face(v) { yawOverride = v; },
    destroy() { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', onMove); removeEventListener('deviceorientation', onOri); renderer.dispose(); canvas.remove(); } };
}
