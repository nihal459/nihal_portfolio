// Wave field of glowing points behind the hero. Loaded lazily so Three.js never blocks first paint.
import * as THREE from 'three';

export function startParticles(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
  camera.position.set(0, 7, 26);

  const COLS = 140, ROWS = 70, GAP = 0.55;
  const count = COLS * ROWS;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = ((i % COLS) - COLS / 2) * GAP;
    pos[i * 3 + 2] = (Math.floor(i / COLS) - ROWS / 2) * GAP;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

  // soft round sprite
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, '#fff'); grd.addColorStop(0.35, 'rgba(255,255,255,.6)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 64, 64);

  const mat = new THREE.PointsMaterial({ size: 0.22, map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false });
  const points = new THREE.Points(geo, mat);
  points.position.y = -4;
  scene.add(points);

  const setColor = () => {
    const light = document.documentElement.dataset.theme === 'light';
    mat.color.set(getComputedStyle(document.documentElement).getPropertyValue('--a1').trim());
    mat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
    mat.opacity = light ? 0.55 : 0.85;
    mat.needsUpdate = true;
  };
  setColor();

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  addEventListener('resize', resize);

  const mouse = { x: 0, y: 0 };
  addEventListener('pointermove', (e) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; });

  let running = true;
  new IntersectionObserver(([e]) => {
    const was = running;
    running = e.isIntersecting;
    if (running && !was) loop(); // restart only if it had stopped, never run two loops
  }).observe(canvas);

  const clock = new THREE.Clock();
  function loop() {
    if (!running) return;
    const t = clock.getElapsedTime() * 0.6;
    for (let i = 0; i < count; i++) {
      const x = pos[i * 3], z = pos[i * 3 + 2];
      pos[i * 3 + 1] = Math.sin(x * 0.25 + t) * 1.2 + Math.cos(z * 0.3 + t * 0.8) * 1.2;
    }
    geo.attributes.position.needsUpdate = true;
    camera.position.x += (mouse.x * 8 - camera.position.x) * 0.04;
    camera.position.y += (7 - mouse.y * 4 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }
  loop();
  return { setColor };
}
