import * as THREE from 'three';

/**
 * Minimal wireframe "operating system" object: a lattice of connected
 * modules that slowly rotates and leans toward the pointer.
 * Mounted lazily by DarkProcessSection; returns a dispose function.
 */
export function mountSystemObject(mount: HTMLElement): () => void {
  const canvas = mount.querySelector<HTMLCanvasElement>('.three-canvas');
  const fallback = mount.querySelector<HTMLElement>('.three-fallback');
  if (!canvas) return () => {};

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    return () => {}; // WebGL unavailable — the SVG fallback stays visible
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  camera.position.set(0, 0.4, 11);

  const group = new THREE.Group();
  scene.add(group);

  const lineMaterial = new THREE.LineBasicMaterial({
    color: 0xf1efeb,
    transparent: true,
    opacity: 0.85,
  });
  const faintMaterial = new THREE.LineBasicMaterial({
    color: 0xf1efeb,
    transparent: true,
    opacity: 0.28,
  });

  // Connected modules: a loose lattice of boxes around a core.
  const modules: { pos: THREE.Vector3; size: [number, number, number] }[] = [
    { pos: new THREE.Vector3(0, 0, 0), size: [2.1, 2.1, 2.1] },
    { pos: new THREE.Vector3(2.6, 1.1, -0.4), size: [1.2, 1.2, 1.2] },
    { pos: new THREE.Vector3(-2.5, 1.4, 0.5), size: [1.0, 1.0, 1.0] },
    { pos: new THREE.Vector3(-2.2, -1.5, -0.6), size: [1.35, 1.35, 1.35] },
    { pos: new THREE.Vector3(2.3, -1.6, 0.7), size: [0.95, 0.95, 0.95] },
    { pos: new THREE.Vector3(0.4, 2.6, 0.2), size: [0.8, 0.8, 0.8] },
    { pos: new THREE.Vector3(-0.5, -2.7, 0.1), size: [0.85, 0.85, 0.85] },
  ];

  const geometries: THREE.BufferGeometry[] = [];

  modules.forEach(({ pos, size }, i) => {
    const box = new THREE.BoxGeometry(...size);
    const edges = new THREE.EdgesGeometry(box);
    box.dispose();
    geometries.push(edges);
    const line = new THREE.LineSegments(edges, i === 0 ? lineMaterial : faintMaterial);
    line.position.copy(pos);
    line.rotation.set(i * 0.35, i * 0.6, i * 0.15);
    group.add(line);
  });

  // Connections from the core to each satellite module.
  const core = modules[0].pos;
  modules.slice(1).forEach(({ pos }) => {
    const geo = new THREE.BufferGeometry().setFromPoints([core, pos]);
    geometries.push(geo);
    group.add(new THREE.Line(geo, faintMaterial));
  });

  // --- Interaction state ---------------------------------------------
  let targetRX = 0;
  let targetRY = 0;
  let pointerX = 0;
  let pointerY = 0;
  let scrollLean = 0;
  let raf = 0;
  let running = false;
  let revealed = false;

  const onPointerMove = (e: PointerEvent) => {
    pointerX = (e.clientX / window.innerWidth) * 2 - 1;
    pointerY = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const onScroll = () => {
    const rect = mount.getBoundingClientRect();
    // -1 … 1 as the mount moves through the viewport
    scrollLean = ((rect.top + rect.height / 2) / window.innerHeight - 0.5) * 2;
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = mount;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(mount);
  resize();

  const startTime = performance.now();

  const tick = () => {
    if (!running) return;
    const t = (performance.now() - startTime) / 1000;

    targetRY += (pointerX * 0.35 - targetRY) * 0.04;
    targetRX += (pointerY * 0.25 - targetRX) * 0.04;

    group.rotation.y = t * 0.12 + targetRY;
    group.rotation.x = targetRX + scrollLean * 0.25;
    group.rotation.z = Math.sin(t * 0.08) * 0.04;
    group.position.y = Math.sin(t * 0.4) * 0.12;

    renderer.render(scene, camera);

    if (!revealed) {
      revealed = true;
      canvas.style.transition = 'opacity 0.8s ease';
      canvas.style.opacity = '1';
      if (fallback) fallback.style.opacity = '0';
    }

    raf = requestAnimationFrame(tick);
  };

  // Render only while on screen.
  const io = new IntersectionObserver((entries) => {
    const visible = entries.some((e) => e.isIntersecting);
    if (visible && !running) {
      running = true;
      raf = requestAnimationFrame(tick);
    } else if (!visible && running) {
      running = false;
      cancelAnimationFrame(raf);
    }
  });
  io.observe(mount);

  return () => {
    running = false;
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('scroll', onScroll);
    geometries.forEach((g) => g.dispose());
    lineMaterial.dispose();
    faintMaterial.dispose();
    renderer.dispose();
  };
}
