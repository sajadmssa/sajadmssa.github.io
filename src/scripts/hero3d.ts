// Hero 3D scene: a slowly turning globe of gold and blue particles with a wireframe
// core, which leans toward the pointer. Loaded lazily; skipped for reduced motion.
import {
  Scene, PerspectiveCamera, WebGLRenderer, BufferGeometry, Float32BufferAttribute, Points,
  PointsMaterial, Group, IcosahedronGeometry, WireframeGeometry, LineSegments, LineBasicMaterial,
  CanvasTexture, AdditiveBlending, NormalBlending, Color,
} from 'three';

export function startHero3D(canvas: HTMLCanvasElement) {
  const small = window.matchMedia('(max-width: 900px)').matches;
  const renderer = new WebGLRenderer({ canvas, antialias: !small, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
  const scene = new Scene();
  const camera = new PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 9;

  // soft round sprite for points
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.35, 'rgba(255,255,255,.55)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const sprite = new CanvasTexture(c);

  const world = new Group();
  scene.add(world);

  // Fibonacci sphere of particles
  const N = small ? 1100 : 2400;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  const gold = new Color('#e9c26a');
  const blue = new Color('#5f9bd6');
  const R = 3.3;
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = i * Math.PI * (3 - Math.sqrt(5));
    const jitter = 1 + (Math.random() - 0.5) * 0.06;
    pos[i * 3] = Math.cos(th) * r * R * jitter;
    pos[i * 3 + 1] = y * R * jitter;
    pos[i * 3 + 2] = Math.sin(th) * r * R * jitter;
    const cc = Math.random() < 0.35 ? gold : blue;
    col[i * 3] = cc.r; col[i * 3 + 1] = cc.g; col[i * 3 + 2] = cc.b;
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new Float32BufferAttribute(col, 3));
  const mat = new PointsMaterial({ size: 0.12, map: sprite, vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending, opacity: 0.9 });
  const globe = new Points(geo, mat);
  world.add(globe);

  // wireframe core + outer ring of dust
  const core = new LineSegments(new WireframeGeometry(new IcosahedronGeometry(1.55, 1)), new LineBasicMaterial({ color: 0xd9ad4f, transparent: true, opacity: 0.45 }));
  world.add(core);
  const dustN = small ? 260 : 520;
  const dpos = new Float32Array(dustN * 3);
  for (let i = 0; i < dustN; i++) {
    const a = Math.random() * Math.PI * 2;
    const rr = 4.2 + Math.random() * 1.4;
    dpos[i * 3] = Math.cos(a) * rr;
    dpos[i * 3 + 1] = (Math.random() - 0.5) * 0.35;
    dpos[i * 3 + 2] = Math.sin(a) * rr;
  }
  const dgeo = new BufferGeometry();
  dgeo.setAttribute('position', new Float32BufferAttribute(dpos, 3));
  const dust = new Points(dgeo, new PointsMaterial({ size: 0.085, map: sprite, color: 0xf3d58a, transparent: true, depthWrite: false, blending: AdditiveBlending, opacity: 0.7 }));
  dust.rotation.x = 0.42;
  world.add(dust);

  // placement: behind the portrait side of the hero
  const rtl = document.documentElement.dir === 'rtl';
  const place = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const narrow = w < 900;
    world.position.x = narrow ? 0 : (rtl ? -1 : 1) * Math.min(3.6, camera.aspect * 2.0);
    world.position.y = narrow ? 1.6 : 0;
    world.scale.setScalar(narrow ? 0.8 : 1);
  };
  place();
  window.addEventListener('resize', place);

  // light/dark: additive blending looks washed on ivory, so use normal blending there
  const applyTheme = () => {
    const light = document.documentElement.dataset.theme === 'light';
    mat.blending = light ? NormalBlending : AdditiveBlending;
    mat.opacity = light ? 0.55 : 0.9;
    mat.needsUpdate = true;
  };
  applyTheme();
  new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  let tx = 0, ty = 0, cx = 0, cy = 0;
  window.addEventListener('pointermove', (e) => {
    tx = (e.clientX / window.innerWidth - 0.5) * 0.5;
    ty = (e.clientY / window.innerHeight - 0.5) * 0.35;
  }, { passive: true });

  let visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0 }).observe(canvas);

  let last = performance.now();
  const tick = (now: number) => {
    requestAnimationFrame(tick);
    if (!visible || document.hidden) { last = now; return; }
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    cx += (tx - cx) * 0.04; cy += (ty - cy) * 0.04;
    globe.rotation.y += dt * 0.08;
    core.rotation.y -= dt * 0.16;
    core.rotation.x += dt * 0.05;
    dust.rotation.y += dt * 0.05;
    world.rotation.y = cx;
    world.rotation.x = cy;
    // scroll: drift up and fade
    const s = Math.min(window.scrollY / window.innerHeight, 1);
    camera.position.z = 9 + s * 3;
    renderer.render(scene, camera);
  };
  requestAnimationFrame(tick);
  canvas.classList.add('ready');
}
