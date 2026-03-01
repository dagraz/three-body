// ============================================================
// Three-Body Problem 2D Periodic Orbit Visualizer
// Data from Li & Liao (2017) equal-mass and Li et al. (2021) unequal-mass
// ============================================================

interface Orbit2D {
  name: string;
  group: string;
  m1: number;
  m2: number;
  m3: number;
  // Initial positions
  r1: [number, number];
  r2: [number, number];
  r3: [number, number];
  // Initial velocities
  v1: [number, number];
  v2: [number, number];
  v3: [number, number];
  T: number;
}

// ---- Equal-mass orbits: m1=m2=m3=1 ----
// Initial positions: (-1,0), (1,0), (0,0)
// Initial velocities: (v1,v2), (v1,v2), (-2v1,-2v2)
function eqOrbit(name: string, cls: string, vx: number, vy: number, T: number): Orbit2D {
  return {
    name, group: cls,
    m1: 1, m2: 1, m3: 1,
    r1: [-1, 0], r2: [1, 0], r3: [0, 0],
    v1: [vx, vy], v2: [vx, vy], v3: [-2*vx, -2*vy],
    T
  };
}

// ---- Unequal-mass orbits ----
// Initial positions: (x1,0), (1,0), (0,0)
// Initial velocities: (0,v1), (0,v2), (0, -(m1*v1+m2*v2)/m3)
function neqOrbit(name: string, m1: number, m2: number, m3: number,
                  x1: number, vy1: number, vy2: number, T: number): Orbit2D {
  return {
    name, group: "Unequal mass (stable)",
    m1, m2, m3,
    r1: [x1, 0], r2: [1, 0], r3: [0, 0],
    v1: [0, vy1], v2: [0, vy2], v3: [0, -(m1*vy1 + m2*vy2)/m3],
    T
  };
}

const ORBITS: Orbit2D[] = [
  // ---- Class I.A: a selection across varying complexity (Lf) ----
  eqOrbit("I.A.1 (Figure-8)", "I.A", 0.3471168881, 0.5327249454,  6.3259139829),
  eqOrbit("I.A.2",            "I.A", 0.3068934205, 0.1255065670,  6.2346748391),
  eqOrbit("I.A.3",            "I.A", 0.6150407229, 0.5226158545, 37.3205235945),
  eqOrbit("I.A.5",            "I.A", 0.4112926910, 0.2607551013, 20.7490650080),
  eqOrbit("I.A.7",            "I.A", 0.1214534165, 0.1012023800, 15.7440944954),
  eqOrbit("I.A.12",           "I.A", 0.1182009612, 0.5847367662, 48.2723717545),
  eqOrbit("I.A.20",           "I.A", 0.0969422653, 0.5615968396, 53.6899444096),

  // ---- Class I.B ----
  eqOrbit("I.B.1",  "I.B", 0.4644451728, 0.3960600146, 14.8943051743),
  eqOrbit("I.B.2",  "I.B", 0.4059155671, 0.2301631260, 13.8671234361),
  eqOrbit("I.B.3",  "I.B", 0.0833000718, 0.1278892555, 10.4648495256),
  eqOrbit("I.B.4",  "I.B", 0.0805842255, 0.5888360898, 21.2723373956),
  eqOrbit("I.B.5",  "I.B", 0.4391659182, 0.4529676431, 28.6692709402),

  // ---- Class II.A ----
  eqOrbit("II.A.1", "II.A", 0.4239199957, 0.4890252375, 121.7417821220),
  eqOrbit("II.A.4", "II.A", 0.0262032843, 0.6907471490,  46.5767068651),

  // ---- Class II.B ----
  eqOrbit("II.B.1", "II.B", 0.3962186234, 0.5086826315, 96.4358796119),
  eqOrbit("II.B.3", "II.B", 0.5091186403, 0.1142951579, 120.8830891862),

  // ---- Class II.C: a selection ----
  eqOrbit("II.C.1",  "II.C", 0.2827020949, 0.3272089716, 10.9633031497),
  eqOrbit("II.C.2",  "II.C", 0.5647061130, 0.5368389792, 54.7501910522),
  eqOrbit("II.C.3",  "II.C", 0.5225201635, 0.2268083872, 26.3193848826),
  eqOrbit("II.C.4",  "II.C", 0.2016783093, 0.4098955437, 21.0205158972),
  eqOrbit("II.C.10", "II.C", 0.1940645812, 0.5765498659, 33.6248550514),

  // ---- Stable unequal-mass orbits (Li et al. 2021) ----
  neqOrbit("Unequal 1 (0.80,0.76,1)",  0.800, 0.756, 1.0, -1.35024519775613e-01, 2.51505829297841, 0.316396261593079, 5.16008719949432),
  neqOrbit("Unequal 2 (0.87,0.80,1)",  0.870, 0.800, 1.0, -1.85517464380132e-01, 2.02215468795289, 0.396897646805765, 5.98891271205882),
  neqOrbit("Unequal 3 (0.92,0.88,1)",  0.921, 0.882, 1.0, -2.50779809470174e-01, 1.63647460168510, 0.425264894759225, 6.59001751352155),
  neqOrbit("Unequal 4 (0.97,1.01,1)",  0.970, 1.009, 1.0, -3.39388717111356e-01, 1.31682105192361, 0.429898279005638, 7.23885799123643),
  neqOrbit("Unequal 5 (1.03,1.13,1)",  1.026, 1.127, 1.0, -4.06924222154966e-01, 1.14627609942234, 0.428318224914640, 7.71367108532583),
];

// ---- Physics ----

type Vec2 = [number, number];
type State2D = [Vec2, Vec2, Vec2, Vec2, Vec2, Vec2]; // r1,r2,r3,v1,v2,v3

function v2add(a: Vec2, b: Vec2): Vec2 { return [a[0]+b[0], a[1]+b[1]]; }
function v2sub(a: Vec2, b: Vec2): Vec2 { return [a[0]-b[0], a[1]-b[1]]; }
function v2scale(a: Vec2, s: number): Vec2 { return [a[0]*s, a[1]*s]; }
function v2norm(a: Vec2): number { return Math.sqrt(a[0]*a[0]+a[1]*a[1]); }

function accel2D(r1: Vec2, r2: Vec2, r3: Vec2, m1: number, m2: number, m3: number): [Vec2, Vec2, Vec2] {
  const d12 = v2sub(r1, r2); const n12 = v2norm(d12); const n12_3 = n12*n12*n12;
  const d13 = v2sub(r1, r3); const n13 = v2norm(d13); const n13_3 = n13*n13*n13;
  const d23 = v2sub(r2, r3); const n23 = v2norm(d23); const n23_3 = n23*n23*n23;

  const a1: Vec2 = v2add(v2scale(d12, -m2/n12_3), v2scale(d13, -m3/n13_3));
  const a2: Vec2 = v2add(v2scale(d12, m1/n12_3), v2scale(d23, -m3/n23_3));
  const a3: Vec2 = v2add(v2scale(d13, m1/n13_3), v2scale(d23, m2/n23_3));
  return [a1, a2, a3];
}

function deriv2D(flat: number[], m1: number, m2: number, m3: number): number[] {
  const r1: Vec2 = [flat[0],flat[1]], r2: Vec2 = [flat[2],flat[3]], r3: Vec2 = [flat[4],flat[5]];
  const v1: Vec2 = [flat[6],flat[7]], v2: Vec2 = [flat[8],flat[9]], v3: Vec2 = [flat[10],flat[11]];
  const [a1, a2, a3] = accel2D(r1, r2, r3, m1, m2, m3);
  return [...v1, ...v2, ...v3, ...a1, ...a2, ...a3];
}

// Adaptive RK4-5 (Dormand-Prince) integrator for close-approach orbits.
// Uses error estimation to shrink the timestep near near-collisions.
function integrateOrbit2D(orbit: Orbit2D, _numSteps: number): { path1: Vec2[], path2: Vec2[], path3: Vec2[] } {
  const m1 = orbit.m1, m2 = orbit.m2, m3 = orbit.m3;
  let flat = [...orbit.r1, ...orbit.r2, ...orbit.r3, ...orbit.v1, ...orbit.v2, ...orbit.v3];

  // Desired number of output samples
  const maxSamples = Math.min(20000, Math.max(4000, Math.round(orbit.T * 200)));
  const sampleDt = orbit.T / maxSamples;

  const path1: Vec2[] = [[...orbit.r1] as Vec2];
  const path2: Vec2[] = [[...orbit.r2] as Vec2];
  const path3: Vec2[] = [[...orbit.r3] as Vec2];

  const tol = 1e-10;
  let t = 0;
  let dt = orbit.T / 10000;
  let nextSample = sampleDt;

  function rk4Pair(f: number[], h: number): [number[], number[]] {
    // Do one step of size h, and two steps of size h/2, for error estimation
    const k1 = deriv2D(f, m1, m2, m3);
    const y2 = f.map((v, i) => v + 0.5*h*k1[i]);
    const k2 = deriv2D(y2, m1, m2, m3);
    const y3 = f.map((v, i) => v + 0.5*h*k2[i]);
    const k3 = deriv2D(y3, m1, m2, m3);
    const y4 = f.map((v, i) => v + h*k3[i]);
    const k4 = deriv2D(y4, m1, m2, m3);
    const full = f.map((v, i) => v + (h/6)*(k1[i] + 2*k2[i] + 2*k3[i] + k4[i]));

    // Two half steps
    const hh = h * 0.5;
    const k1a = k1; // reuse
    const y2a = f.map((v, i) => v + 0.5*hh*k1a[i]);
    const k2a = deriv2D(y2a, m1, m2, m3);
    const y3a = f.map((v, i) => v + 0.5*hh*k2a[i]);
    const k3a = deriv2D(y3a, m1, m2, m3);
    const y4a = f.map((v, i) => v + hh*k3a[i]);
    const k4a = deriv2D(y4a, m1, m2, m3);
    let mid = f.map((v, i) => v + (hh/6)*(k1a[i] + 2*k2a[i] + 2*k3a[i] + k4a[i]));

    const k1b = deriv2D(mid, m1, m2, m3);
    const y2b = mid.map((v, i) => v + 0.5*hh*k1b[i]);
    const k2b = deriv2D(y2b, m1, m2, m3);
    const y3b = mid.map((v, i) => v + 0.5*hh*k2b[i]);
    const k3b = deriv2D(y3b, m1, m2, m3);
    const y4b = mid.map((v, i) => v + hh*k3b[i]);
    const k4b = deriv2D(y4b, m1, m2, m3);
    const half2 = mid.map((v, i) => v + (hh/6)*(k1b[i] + 2*k2b[i] + 2*k3b[i] + k4b[i]));

    return [full, half2];
  }

  const maxIter = 2000000; // safety limit
  let iter = 0;
  while (t < orbit.T && iter < maxIter) {
    iter++;
    // Don't overshoot the period
    if (t + dt > orbit.T) dt = orbit.T - t;

    const [full, half2] = rk4Pair(flat, dt);

    // Error estimate: difference between full step and two half steps
    let err = 0;
    for (let i = 0; i < flat.length; i++) {
      err += (full[i] - half2[i]) ** 2;
    }
    err = Math.sqrt(err);

    if (err < tol || dt < 1e-14) {
      // Accept step (use the more accurate half2 result)
      flat = half2;
      t += dt;

      // Sample points at regular intervals
      while (nextSample <= t + 1e-15 && path1.length < maxSamples + 1) {
        path1.push([flat[0], flat[1]]);
        path2.push([flat[2], flat[3]]);
        path3.push([flat[4], flat[5]]);
        nextSample += sampleDt;
      }

      // Grow step size
      if (err > 0) {
        dt = Math.min(dt * Math.min(2, 0.9 * (tol / err) ** 0.2), sampleDt);
      } else {
        dt = Math.min(dt * 2, sampleDt);
      }
    } else {
      // Reject step, shrink
      dt *= Math.max(0.1, 0.9 * (tol / err) ** 0.25);
    }
  }

  return { path1, path2, path3 };
}

// ---- Rendering ----

const STAR_COLORS = {
  core1: { r: 255, g: 220, b: 200 },
  core2: { r: 200, g: 220, b: 255 },
  core3: { r: 255, g: 240, b: 210 },
  dust1: { r: 255, g: 180, b: 140 },
  dust2: { r: 150, g: 180, b: 255 },
  dust3: { r: 240, g: 220, b: 160 },
};

const canvas = document.getElementById('canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
const selectEl = document.getElementById('orbit-select') as HTMLSelectElement;
const toggleBtn = document.getElementById('toggle-mode') as HTMLButtonElement;
const resetBtn = document.getElementById('reset-view') as HTMLButtonElement;
const infoEl = document.getElementById('info') as HTMLDivElement;
const speedSlider = document.getElementById('speed') as HTMLInputElement;
const speedVal = document.getElementById('speed-val') as HTMLSpanElement;

let animated = true;
let animTime = 0;
let speedMult = 1;
let currentOrbit: Orbit2D = ORBITS[0];
let paths: { path1: Vec2[], path2: Vec2[], path3: Vec2[] } | null = null;

// View: pan and zoom
let viewCX = 0, viewCY = 0;
let viewScale = 150;
let defaultScale = 150;

function toScreen(p: Vec2): [number, number] {
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  return [cx + (p[0] - viewCX) * viewScale, cy - (p[1] - viewCY) * viewScale];
}

function getAutoScale(): number {
  if (!paths) return 150;
  let maxR = 0;
  for (const path of [paths.path1, paths.path2, paths.path3]) {
    for (const p of path) {
      const r = Math.max(Math.abs(p[0]), Math.abs(p[1]));
      if (r > maxR) maxR = r;
    }
  }
  return Math.min(300, Math.max(60, 280 / (maxR + 0.3)));
}

// ---- Star and trail drawing (same aesthetic as 3D version) ----

function drawStar(pos: Vec2, color: {r:number,g:number,b:number}, massScale: number = 1) {
  const p = toScreen(pos);
  const baseR = 5 * massScale;

  const glowR = baseR * 4;
  const glow = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], glowR);
  glow.addColorStop(0, `rgba(${color.r},${color.g},${color.b},0.3)`);
  glow.addColorStop(0.3, `rgba(${color.r},${color.g},${color.b},0.08)`);
  glow.addColorStop(1, `rgba(${color.r},${color.g},${color.b},0)`);
  ctx.beginPath();
  ctx.arc(p[0], p[1], glowR, 0, Math.PI * 2);
  ctx.fillStyle = glow;
  ctx.fill();

  const core = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], baseR);
  core.addColorStop(0, '#ffffff');
  core.addColorStop(0.4, `rgba(${color.r},${color.g},${color.b},0.9)`);
  core.addColorStop(1, `rgba(${color.r},${color.g},${color.b},0)`);
  ctx.beginPath();
  ctx.arc(p[0], p[1], baseR, 0, Math.PI * 2);
  ctx.fillStyle = core;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(p[0], p[1], baseR * 0.3, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.fill();
}

function sparseTrailIndices(n: number, maxPts: number): number[] {
  if (n <= maxPts) {
    const out: number[] = [];
    for (let i = 0; i < n; i++) out.push(i);
    return out;
  }
  const indices: number[] = [];
  const tailEnd = Math.floor(n * 0.6);
  const midEnd = Math.floor(n * 0.9);
  const tailBudget = Math.floor(maxPts * 0.15);
  const midBudget = Math.floor(maxPts * 0.30);

  const tailStep = Math.max(1, Math.floor(tailEnd / tailBudget));
  for (let i = 0; i < tailEnd; i += tailStep) indices.push(i);
  const midStep = Math.max(1, Math.floor((midEnd - tailEnd) / midBudget));
  for (let i = tailEnd; i < midEnd; i += midStep) indices.push(i);
  const headStep = Math.max(1, Math.floor((n - midEnd) / (maxPts - tailBudget - midBudget)));
  for (let i = midEnd; i < n; i += headStep) indices.push(i);
  if (indices[indices.length - 1] !== n - 1) indices.push(n - 1);
  return indices;
}

function drawDustTrail(path: Vec2[], dust: {r:number,g:number,b:number}, maxAlpha: number = 0.7) {
  if (path.length < 2) return;
  const MAX_TRAIL_PTS = 2000;
  const indices = sparseTrailIndices(path.length, MAX_TRAIL_PTS);
  const m = indices.length;
  if (m < 2) return;

  const numBands = 25;
  const bandSize = Math.max(1, Math.floor(m / numBands));

  for (let b = 0; b < numBands; b++) {
    const startI = b * bandSize;
    const endI = (b === numBands - 1) ? m - 1 : Math.min((b + 1) * bandSize, m - 1);
    if (startI >= endI) continue;

    const midFrac = ((startI + endI) / 2) / m;
    const alpha = maxAlpha * midFrac * midFrac * midFrac;
    const width = 0.4 + 3.0 * (1 - midFrac);

    ctx.beginPath();
    const p0 = toScreen(path[indices[startI]]);
    ctx.moveTo(p0[0], p0[1]);
    for (let i = startI + 1; i <= endI; i++) {
      const p = toScreen(path[indices[i]]);
      ctx.lineTo(p[0], p[1]);
    }
    ctx.strokeStyle = `rgba(${dust.r},${dust.g},${dust.b},${alpha})`;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

function drawGhostPath(path: Vec2[], dust: {r:number,g:number,b:number}, alpha: number = 0.08) {
  if (path.length < 2) return;
  ctx.beginPath();
  const p0 = toScreen(path[0]);
  ctx.moveTo(p0[0], p0[1]);
  for (let i = 1; i < path.length; i++) {
    const p = toScreen(path[i]);
    ctx.lineTo(p[0], p[1]);
  }
  ctx.strokeStyle = `rgba(${dust.r},${dust.g},${dust.b},${alpha})`;
  ctx.lineWidth = 0.8;
  ctx.stroke();
}

function drawStaticPath(path: Vec2[], dust: {r:number,g:number,b:number}) {
  if (path.length < 2) return;
  ctx.beginPath();
  const p0 = toScreen(path[0]);
  ctx.moveTo(p0[0], p0[1]);
  for (let i = 1; i < path.length; i++) {
    const p = toScreen(path[i]);
    ctx.lineTo(p[0], p[1]);
  }
  ctx.strokeStyle = `rgba(${dust.r},${dust.g},${dust.b},0.15)`;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(p0[0], p0[1]);
  for (let i = 1; i < path.length; i++) {
    const p = toScreen(path[i]);
    ctx.lineTo(p[0], p[1]);
  }
  ctx.strokeStyle = `rgba(${dust.r},${dust.g},${dust.b},0.5)`;
  ctx.lineWidth = 1;
  ctx.stroke();
}

function drawInitialMarker(pos: Vec2, color: {r:number,g:number,b:number}) {
  const p = toScreen(pos);
  const glow = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 6);
  glow.addColorStop(0, 'rgba(255,255,255,0.6)');
  glow.addColorStop(0.5, `rgba(${color.r},${color.g},${color.b},0.3)`);
  glow.addColorStop(1, `rgba(${color.r},${color.g},${color.b},0)`);
  ctx.beginPath();
  ctx.arc(p[0], p[1], 6, 0, Math.PI * 2);
  ctx.fillStyle = glow;
  ctx.fill();
}

// ---- UI ----

function populateSelect() {
  const groups = new Map<string, Orbit2D[]>();
  for (const o of ORBITS) {
    if (!groups.has(o.group)) groups.set(o.group, []);
    groups.get(o.group)!.push(o);
  }
  for (const [label, orbits] of groups) {
    const optgroup = document.createElement('optgroup');
    optgroup.label = label;
    for (const orbit of orbits) {
      const opt = document.createElement('option');
      opt.value = orbit.name;
      const massInfo = orbit.m1 === 1 && orbit.m2 === 1 && orbit.m3 === 1
        ? 'equal mass'
        : `m=(${orbit.m1},${orbit.m2},${orbit.m3})`;
      opt.textContent = `${orbit.name} — ${massInfo}`;
      if (orbit === currentOrbit) opt.selected = true;
      optgroup.appendChild(opt);
    }
    selectEl.appendChild(optgroup);
  }
}

function loadOrbit(orbit: Orbit2D) {
  currentOrbit = orbit;
  paths = integrateOrbit2D(orbit, 0);
  animTime = 0;
  viewScale = getAutoScale();
  defaultScale = viewScale;
  viewCX = 0;
  viewCY = 0;

  const massInfo = orbit.m1 === 1 && orbit.m2 === 1 && orbit.m3 === 1
    ? 'm₁=m₂=m₃=1'
    : `m₁=${orbit.m1}, m₂=${orbit.m2}, m₃=${orbit.m3}`;
  infoEl.innerHTML = `<b>${orbit.name}</b> — ${orbit.group} — ${massInfo} — Period T=${orbit.T.toFixed(4)}`;
}

function render() {
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  if (!paths) return;

  if (!animated) {
    drawStaticPath(paths.path1, STAR_COLORS.dust1);
    drawStaticPath(paths.path2, STAR_COLORS.dust2);
    drawStaticPath(paths.path3, STAR_COLORS.dust3);
    drawInitialMarker(paths.path1[0], STAR_COLORS.core1);
    drawInitialMarker(paths.path2[0], STAR_COLORS.core2);
    drawInitialMarker(paths.path3[0], STAR_COLORS.core3);
  } else {
    const n = paths.path1.length;
    const frac = (animTime % currentOrbit.T) / currentOrbit.T;
    const idx = Math.floor(frac * (n - 1));

    drawGhostPath(paths.path1, STAR_COLORS.dust1, 0.06);
    drawGhostPath(paths.path2, STAR_COLORS.dust2, 0.06);
    drawGhostPath(paths.path3, STAR_COLORS.dust3, 0.06);

    // Comet trails with wrap
    const desiredTrail = Math.floor(n * 0.85);
    let trail1: Vec2[], trail2: Vec2[], trail3: Vec2[];
    if (idx >= desiredTrail) {
      trail1 = paths.path1.slice(idx - desiredTrail, idx + 1);
      trail2 = paths.path2.slice(idx - desiredTrail, idx + 1);
      trail3 = paths.path3.slice(idx - desiredTrail, idx + 1);
    } else {
      const fromEnd = desiredTrail - idx;
      trail1 = [...paths.path1.slice(n - 1 - fromEnd, n - 1), ...paths.path1.slice(0, idx + 1)];
      trail2 = [...paths.path2.slice(n - 1 - fromEnd, n - 1), ...paths.path2.slice(0, idx + 1)];
      trail3 = [...paths.path3.slice(n - 1 - fromEnd, n - 1), ...paths.path3.slice(0, idx + 1)];
    }
    if (trail1.length > 1) {
      drawDustTrail(trail1, STAR_COLORS.dust1, 0.6);
      drawDustTrail(trail2, STAR_COLORS.dust2, 0.6);
      drawDustTrail(trail3, STAR_COLORS.dust3, 0.6);
    }

    const m3scale = (currentOrbit.m1 === currentOrbit.m2 && currentOrbit.m2 === currentOrbit.m3) ? 1 : 0.85;
    drawStar(paths.path1[idx], STAR_COLORS.core1);
    drawStar(paths.path2[idx], STAR_COLORS.core2);
    drawStar(paths.path3[idx], STAR_COLORS.core3, m3scale);
  }
}

let lastTime = 0;
function animate(time: number) {
  if (lastTime === 0) lastTime = time;
  const dt = (time - lastTime) / 1000;
  lastTime = time;
  if (animated) {
    animTime += dt * speedMult * 2;
  }
  render();
  requestAnimationFrame(animate);
}

// ---- Events ----

// Pan with mouse drag
let dragging = false;
let lastMX = 0, lastMY = 0;

canvas.addEventListener('mousedown', (e) => {
  dragging = true;
  lastMX = e.clientX;
  lastMY = e.clientY;
  canvas.style.cursor = 'grabbing';
});
window.addEventListener('mousemove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - lastMX;
  const dy = e.clientY - lastMY;
  viewCX -= dx / viewScale;
  viewCY += dy / viewScale;
  lastMX = e.clientX;
  lastMY = e.clientY;
});
window.addEventListener('mouseup', () => {
  dragging = false;
  canvas.style.cursor = 'grab';
});

canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  const factor = e.deltaY > 0 ? 0.9 : 1.1;
  viewScale *= factor;
  viewScale = Math.max(20, Math.min(800, viewScale));
}, { passive: false });

// Touch
let lastTouchDist = 0;
let lastTouchX = 0, lastTouchY = 0;
canvas.addEventListener('touchstart', (e) => {
  e.preventDefault();
  if (e.touches.length === 1) {
    lastTouchX = e.touches[0].clientX;
    lastTouchY = e.touches[0].clientY;
  } else if (e.touches.length === 2) {
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    lastTouchDist = Math.sqrt(dx*dx + dy*dy);
  }
}, { passive: false });
canvas.addEventListener('touchmove', (e) => {
  e.preventDefault();
  if (e.touches.length === 1) {
    const dx = e.touches[0].clientX - lastTouchX;
    const dy = e.touches[0].clientY - lastTouchY;
    viewCX -= dx / viewScale;
    viewCY += dy / viewScale;
    lastTouchX = e.touches[0].clientX;
    lastTouchY = e.touches[0].clientY;
  } else if (e.touches.length === 2) {
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    const dist = Math.sqrt(dx*dx + dy*dy);
    viewScale *= dist / lastTouchDist;
    viewScale = Math.max(20, Math.min(800, viewScale));
    lastTouchDist = dist;
  }
}, { passive: false });

selectEl.addEventListener('change', () => {
  const orbit = ORBITS.find(o => o.name === selectEl.value);
  if (orbit) loadOrbit(orbit);
});

toggleBtn.addEventListener('click', () => {
  animated = !animated;
  toggleBtn.textContent = animated ? 'Static' : 'Animate';
  toggleBtn.classList.toggle('active', !animated);
  animTime = 0;
});

resetBtn.addEventListener('click', () => {
  viewScale = defaultScale;
  viewCX = 0;
  viewCY = 0;
  animTime = 0;
});

speedSlider.addEventListener('input', () => {
  speedMult = parseFloat(speedSlider.value);
  speedVal.textContent = speedMult.toFixed(1) + 'x';
});

// ---- Init ----
canvas.style.cursor = 'grab';
populateSelect();
loadOrbit(currentOrbit);
requestAnimationFrame(animate);
