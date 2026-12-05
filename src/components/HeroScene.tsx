import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

// 3D take on the hero flash tile: a slowly turning field of tiles where an accent
// tile races across the grid, lifting and lighting the tiles it passes.
// Loaded only on desktop with motion allowed (see client:media in index.astro).

const COLS = 30;
const ROWS = 18;
const GAP = 1.08; // tile pitch; tiles are 1 unit wide
const STEP = 0.055; // seconds per move, matches the 2D version
const DECAY = 1.6; // trail fade per second (~600ms tail)
const LIFT = 0.6; // how high a hot tile rises

type Theme = { accent: THREE.Color; base: THREE.Color; bg: THREE.Color; dark: boolean };

const readTheme = (): Theme => {
  const css = getComputedStyle(document.documentElement);
  const dark = document.documentElement.dataset.theme !== 'light';
  const bg = new THREE.Color(css.getPropertyValue('--bg').trim() || (dark ? '#09090b' : '#fafafa'));
  return {
    accent: new THREE.Color(css.getPropertyValue('--accent').trim() || '#8b87ff'),
    bg,
    base: bg.clone().lerp(new THREE.Color(dark ? '#ffffff' : '#000000'), dark ? 0.07 : 0.02),
    dark,
  };
};

function useTheme() {
  const [theme, setTheme] = useState(readTheme);
  useEffect(() => {
    const mo = new MutationObserver(() => setTheme(readTheme()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);
  return theme;
}

function Tiles({ theme }: { theme: Theme }) {
  const mesh = useRef<THREE.InstancedMesh>(null!);
  const group = useRef<THREE.Group>(null!);
  const { scene, pointer, camera, gl } = useThree();
  const count = COLS * ROWS;
  const heat = useMemo(() => new Float32Array(count), [count]);
  const blocked = useMemo(() => new Uint8Array(count), [count]);
  const sinceBlock = useRef(1);
  const walk = useRef({ x: Math.floor(COLS * 0.7), y: Math.floor(ROWS * 0.6), dx: 1, dy: 0, acc: 0 });
  const tmp = useMemo(() => ({ m: new THREE.Object3D(), c: new THREE.Color() }), []);
  // Hot tiles glow: push the accent past 1.0 so it reads as light, not paint
  const hot = useMemo(() => theme.accent.clone().multiplyScalar(theme.dark ? 3 : 1.6), [theme]);

  // Create per-tile colours before the first render so the shader compiles with them
  useLayoutEffect(() => {
    mesh.current.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3);
  }, [count]);

  useEffect(() => {
    scene.fog = new THREE.Fog(theme.bg, 16, 36);
  }, [scene, theme]);

  // Keep the racing tile in the part of the field the camera frames well
  const free = (x: number, y: number) => x >= 1 && y >= 1 && x < COLS - 1 && y < ROWS - 1 && !blocked[y * COLS + x];

  // Like the 2D version, keep the racing tile out from behind text, buttons and the card:
  // project each tile to the screen and block the ones that land on hero content.
  const updateBlocked = () => {
    const hero = document.getElementById('top');
    if (!hero) return;
    const c = gl.domElement.getBoundingClientRect();
    const pad = 28;
    const rects = [...hero.querySelectorAll<HTMLElement>('[data-reveal], dl, aside')]
      .map((el) => el.getBoundingClientRect())
      .filter((b) => b.width > 0)
      .map((b) => [b.left - c.left - pad, b.top - c.top - pad * 2.5, b.right - c.left + pad, b.bottom - c.top + pad]);
    const v = new THREE.Vector3();
    group.current.updateMatrixWorld();
    for (let i = 0; i < count; i++) {
      v.set(((i % COLS) - (COLS - 1) / 2) * GAP, 0, (Math.floor(i / COLS) - (ROWS - 1) / 2) * GAP);
      v.applyMatrix4(group.current.matrixWorld).project(camera);
      const px = ((v.x + 1) / 2) * c.width, py = ((1 - v.y) / 2) * c.height;
      blocked[i] = rects.some(([l, t, r, b]) => px > l && px < r && py > t && py < b) ? 1 : 0;
    }
  };

  const move = () => {
    const w = walk.current;
    const opts = [
      [w.dx, w.dy],
      [w.dy, -w.dx],
      [-w.dy, w.dx],
    ].filter(([dx, dy]) => free(w.x + dx, w.y + dy));
    let d = opts[0] && opts[0][0] === w.dx && opts[0][1] === w.dy && Math.random() > 0.3 ? opts[0] : opts[Math.floor(Math.random() * opts.length)];
    if (!d && free(w.x - w.dx, w.y - w.dy)) d = [-w.dx, -w.dy];
    if (!d) {
      // Boxed in (content moved over us): jump to a random open tile
      const open = [...blocked.keys()].filter((i) => free(i % COLS, Math.floor(i / COLS)));
      const i = open[Math.floor(Math.random() * open.length)];
      if (i === undefined) return;
      w.x = i % COLS;
      w.y = Math.floor(i / COLS);
    } else {
      [w.dx, w.dy] = d;
      w.x += w.dx;
      w.y += w.dy;
    }
    heat[w.y * COLS + w.x] = 1;
  };

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    const w = walk.current;
    sinceBlock.current += dt;
    if (sinceBlock.current > 0.4) {
      updateBlocked();
      sinceBlock.current = 0;
    }
    w.acc += dt;
    while (w.acc >= STEP) {
      move();
      w.acc -= STEP;
    }

    // Slow turn plus a gentle tilt toward the pointer
    const t = state.clock.elapsedTime;
    const g = group.current;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, Math.sin(t * 0.08) * 0.35 + pointer.x * 0.12, 0.04);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -pointer.y * 0.06, 0.04);

    const head = w.y * COLS + w.x;
    for (let i = 0; i < count; i++) {
      const h = (heat[i] = Math.max(0, heat[i] - DECAY * dt));
      const x = i % COLS;
      const y = Math.floor(i / COLS);
      const k = i === head ? 1 : h * h;
      tmp.m.position.set((x - (COLS - 1) / 2) * GAP, k * LIFT, (y - (ROWS - 1) / 2) * GAP);
      tmp.m.scale.set(1, 1 + k * 1.5, 1);
      tmp.m.updateMatrix();
      mesh.current.setMatrixAt(i, tmp.m.matrix);
      tmp.c.copy(theme.base).lerp(hot, i === head ? 1 : k * 0.85);
      mesh.current.setColorAt(i, tmp.c);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
        <boxGeometry args={[1, 0.12, 1]} />
        <meshStandardMaterial roughness={0.55} metalness={0.15} />
      </instancedMesh>
      <HeadLight theme={theme} walk={walk} />
    </group>
  );
}

// A point light that follows the racing tile, so it glows onto its neighbours
function HeadLight({ theme, walk }: { theme: Theme; walk: React.RefObject<{ x: number; y: number }> }) {
  const light = useRef<THREE.PointLight>(null!);
  useFrame(() => {
    const w = walk.current!;
    const tx = (w.x - (COLS - 1) / 2) * GAP;
    const tz = (w.y - (ROWS - 1) / 2) * GAP;
    light.current.position.x = THREE.MathUtils.lerp(light.current.position.x, tx, 0.35);
    light.current.position.z = THREE.MathUtils.lerp(light.current.position.z, tz, 0.35);
  });
  return <pointLight ref={light} position={[0, 1.6, 0]} color={theme.accent} intensity={theme.dark ? 9 : 6} distance={7} decay={1.6} />;
}

const hasWebGL = () => {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
};

function Scene() {
  const theme = useTheme();
  const wrap = useRef<HTMLDivElement>(null);
  const [ok] = useState(hasWebGL);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ok || !wrap.current) return;
    const hero = document.getElementById('top');
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(wrap.current);
    return () => {
      io.disconnect();
      hero?.classList.remove('has-3d');
    };
  }, [ok]);

  if (!ok) return null;

  return (
    <div ref={wrap} className="hero-3d pointer-events-none absolute inset-0" data-ready={ready || undefined} aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 13, 17], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        onCreated={({ camera }) => {
          camera.lookAt(2, 0, 1);
          // Hand the hero over from the flat canvas once the 3D scene is drawing
          requestAnimationFrame(() => {
            document.getElementById('top')?.classList.add('has-3d');
            setReady(true);
          });
        }}
      >
        <ambientLight intensity={theme.dark ? 0.6 : 1.4} />
        <directionalLight position={[6, 12, 4]} intensity={theme.dark ? 0.9 : 1.6} />
        <Tiles theme={theme} />
      </Canvas>
    </div>
  );
}

// Render nothing on the server: the scene needs the browser (WebGL, CSS variables)
export default function HeroScene() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? <Scene /> : null;
}
