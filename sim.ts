// ============================================================
// Three-Body Problem 3D Periodic Orbit Visualizer
// Data from Li & Liao (2025) — Tables S1, S2, S3
// ============================================================

interface OrbitData {
  name: string;
  group: string;      // "S1" | "S2" | "S3"
  m3: number;
  z0: number;
  vx: number;
  vy: number;
  vz: number;
  T: number;
  stable: boolean;
}

// ---- Orbit data from the paper ----
const ORBITS: OrbitData[] = [
  // Table S1: General 3D periodic orbits
  { name:"O2(1.2)",   group:"S1", m3:1.2, z0: 1.0220057827, vx:-0.2726000075, vy:-0.4320937120, vz: 0.6294734072, T: 6.9057763983, stable:false },
  { name:"O8(0.6)",   group:"S1", m3:0.6, z0: 0.7237945406, vx: 0.2174530971, vy:-0.2402350973, vz: 0.4807213530, T: 8.2513531298, stable:false },
  { name:"O3(1.0)",   group:"S1", m3:1.0, z0: 0.4768782643, vx: 0.4021369101, vy: 0.1803569513, vz: 0.2104451281, T: 6.8316220363, stable:true  },
  { name:"O4(1.0)",   group:"S1", m3:1.0, z0: 0.1065646507, vx: 0.4139607310, vy: 0.0470469036, vz: 0.0442991184, T: 7.2303054580, stable:true  },
  { name:"O6(1.0)",   group:"S1", m3:1.0, z0: 0.2573811087, vx: 0.3024172440, vy: 0.5605694809, vz: 0.0052896109, T:13.6540158420, stable:false },
  { name:"O6(1.2)",   group:"S1", m3:1.2, z0: 0.4425497655, vx: 0.6330086780, vy: 0.1748576434, vz:-0.2606949543, T: 8.2359759431, stable:false },

  // Table S2: Choreographic orbits (m3=1.0, all bodies trace same path)
  { name:"O62(1.0)",   group:"S2", m3:1.0, z0: 0.1425456002, vx: 0.3497395258, vy: 0.6024596958, vz: 0.0056258558, T: 44.413258151, stable:false },
  { name:"O64(1.0)",   group:"S2", m3:1.0, z0: 0.2408981932, vx: 0.2973674457, vy: 0.5512799829, vz: 0.0064720701, T: 45.160913797, stable:false },
  { name:"O231(1.0)",  group:"S2", m3:1.0, z0: 0.1344934580, vx: 0.3374640771, vy: 0.5349539151, vz: 0.0017586983, T: 82.638396171, stable:true  },
  { name:"O264(1.0)",  group:"S2", m3:1.0, z0: 0.1252726231, vx: 0.3381255950, vy: 0.5347808314, vz: 0.0018426278, T: 88.847804260, stable:true  },
  { name:"O468(1.0)",  group:"S2", m3:1.0, z0: 0.1988255998, vx: 0.3578926853, vy: 0.5341319746, vz:-0.0005338972, T:116.03279244,  stable:false },
  { name:"O524(1.0)",  group:"S2", m3:1.0, z0: 0.0929210534, vx: 0.3419933360, vy: 0.5339973317, vz: 0.0016826416, T:120.41512314,  stable:true  },
  { name:"O574(1.0)",  group:"S2", m3:1.0, z0: 0.2489590687, vx: 0.3387179405, vy: 0.5591724911, vz:-0.0025336443, T:125.35891398,  stable:true  },
  { name:"O609(1.0)",  group:"S2", m3:1.0, z0: 0.0790820233, vx: 0.2865327495, vy: 0.5329532077, vz: 0.0013330149, T:128.85423891,  stable:false },
  { name:"O617(1.0)",  group:"S2", m3:1.0, z0: 0.2505954839, vx: 0.3188383735, vy: 0.5514584074, vz: 0.0007228592, T:129.27664287,  stable:false },
  { name:"O623(1.0)",  group:"S2", m3:1.0, z0: 0.2488437965, vx: 0.2927777797, vy: 0.5541384630, vz: 0.0069945424, T:129.75160287,  stable:false },
  { name:"O735(1.0)",  group:"S2", m3:1.0, z0: 0.1452347854, vx: 0.3326355750, vy: 0.5261606979, vz:-0.0031374383, T:140.41031143,  stable:false },
  { name:"O793(1.0)",  group:"S2", m3:1.0, z0: 0.1506685688, vx: 0.3350937216, vy: 0.5352899296, vz: 0.0012102376, T:146.29315855,  stable:false },
  { name:"O941(1.0)",  group:"S2", m3:1.0, z0: 0.1395714218, vx: 0.3367207617, vy: 0.5350527158, vz: 0.0016586447, T:158.93652668,  stable:true  },
  { name:"O1034(1.0)", group:"S2", m3:1.0, z0: 0.0799521010, vx: 0.3999138373, vy: 0.5289278647, vz: 0.0026785167, T:166.84804313,  stable:false },
  { name:"O1062(1.0)", group:"S2", m3:1.0, z0: 0.2538785758, vx: 0.3085586274, vy: 0.5550689665, vz: 0.0034527926, T:168.87732550,  stable:true  },
  { name:"O1114(1.0)", group:"S2", m3:1.0, z0: 0.1971915946, vx: 0.3420813254, vy: 0.5378218402, vz: 0.0014597659, T:172.79868625,  stable:true  },
  { name:"O1172(1.0)", group:"S2", m3:1.0, z0: 0.0632330410, vx: 0.3447381885, vy: 0.5333058139, vz: 0.0012154707, T:177.26783502,  stable:true  },
  { name:"O1265(1.0)", group:"S2", m3:1.0, z0: 0.0610618149, vx: 0.3448983839, vy: 0.5332662380, vz: 0.0011774766, T:183.58838190,  stable:true  },
  { name:"O1414(1.0)", group:"S2", m3:1.0, z0: 0.0497929137, vx: 0.2687305048, vy: 0.5260351592, vz: 0.0003215065, T:195.57410885,  stable:true  },
  { name:"O1488(1.0)", group:"S2", m3:1.0, z0: 0.1578854412, vx: 0.3356140271, vy: 0.5322820636, vz:-0.0022004697, T:201.97023210,  stable:true  },
  { name:"O1497(1.0)", group:"S2", m3:1.0, z0: 0.1101954040, vx: 0.3394041421, vy: 0.5349177826, vz: 0.0020614880, T:203.02355527,  stable:true  },

  // Table S3: Piano-trio orbits (two bodies on same path, third on different path)
  { name:"O6(0.6)",    group:"S3", m3:0.6, z0: 0.6146043588, vx: 0.1038104823, vy: 0.0724946332, vz: 0.0589669051, T: 7.9743488400, stable:false },
  { name:"O26(1.1)",   group:"S3", m3:1.1, z0: 0.6171727965, vx: 0.5056391099, vy: 0.2892390740, vz: 0.0063478431, T:27.381502412,  stable:false },
  { name:"O48(0.5)",   group:"S3", m3:0.5, z0: 0.2535626975, vx: 0.3024933062, vy: 0.0761315116, vz:-0.0039679961, T:90.118410122,  stable:true  },
  { name:"O267(0.9)",  group:"S3", m3:0.9, z0: 0.5728874260, vx: 0.3205703620, vy: 0.2334644792, vz: 0.0031450925, T:86.966037898,  stable:true  },
];

// ---- Physics: 3-body gravitational simulation ----

type Vec3 = [number, number, number];
type State = [Vec3, Vec3, Vec3, Vec3, Vec3, Vec3]; // r1, r2, r3, v1, v2, v3

function vadd(a: Vec3, b: Vec3): Vec3 { return [a[0]+b[0], a[1]+b[1], a[2]+b[2]]; }
function vsub(a: Vec3, b: Vec3): Vec3 { return [a[0]-b[0], a[1]-b[1], a[2]-b[2]]; }
function vscale(a: Vec3, s: number): Vec3 { return [a[0]*s, a[1]*s, a[2]*s]; }
function vnorm(a: Vec3): number { return Math.sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2]); }

function computeAccelerations(r1: Vec3, r2: Vec3, r3: Vec3, m1: number, m2: number, m3: number): [Vec3, Vec3, Vec3] {
  const d12 = vsub(r1, r2); const n12 = vnorm(d12); const n12_3 = n12*n12*n12;
  const d13 = vsub(r1, r3); const n13 = vnorm(d13); const n13_3 = n13*n13*n13;
  const d23 = vsub(r2, r3); const n23 = vnorm(d23); const n23_3 = n23*n23*n23;

  const a1: Vec3 = vadd(vscale(d12, -m2/n12_3), vscale(d13, -m3/n13_3));
  const a2: Vec3 = vadd(vscale(d12,  m1/n12_3), vscale(d23, -m3/n23_3));
  const a3: Vec3 = vadd(vscale(d13,  m1/n13_3), vscale(d23,  m2/n23_3));
  return [a1, a2, a3];
}

function stateToFlat(s: State): number[] {
  return [...s[0], ...s[1], ...s[2], ...s[3], ...s[4], ...s[5]];
}

function flatToState(f: number[]): State {
  return [
    [f[0],f[1],f[2]], [f[3],f[4],f[5]], [f[6],f[7],f[8]],
    [f[9],f[10],f[11]], [f[12],f[13],f[14]], [f[15],f[16],f[17]]
  ];
}

function derivative(flat: number[], m1: number, m2: number, m3: number): number[] {
  const s = flatToState(flat);
  const [a1, a2, a3] = computeAccelerations(s[0], s[1], s[2], m1, m2, m3);
  return [...s[3], ...s[4], ...s[5], ...a1, ...a2, ...a3];
}

function rk4Step(flat: number[], dt: number, m1: number, m2: number, m3: number): number[] {
  const k1 = derivative(flat, m1, m2, m3);
  const y2 = flat.map((v, i) => v + 0.5*dt*k1[i]);
  const k2 = derivative(y2, m1, m2, m3);
  const y3 = flat.map((v, i) => v + 0.5*dt*k2[i]);
  const k3 = derivative(y3, m1, m2, m3);
  const y4 = flat.map((v, i) => v + dt*k3[i]);
  const k4 = derivative(y4, m1, m2, m3);
  return flat.map((v, i) => v + (dt/6)*(k1[i] + 2*k2[i] + 2*k3[i] + k4[i]));
}

// Integrate the orbit and return sampled positions
function integrateOrbit(orbit: OrbitData, numSteps: number): { path1: Vec3[], path2: Vec3[], path3: Vec3[] } {
  const m1 = 1, m2 = 1, m3 = orbit.m3;
  const r1: Vec3 = [-1, 0, 0];
  const r2: Vec3 = [1, 0, 0];
  const r3: Vec3 = [0, 0, orbit.z0];
  const v1: Vec3 = [orbit.vx, orbit.vy, orbit.vz];
  const v2: Vec3 = [orbit.vx, orbit.vy, -orbit.vz];
  const v3: Vec3 = [-(m1+m2)*orbit.vx/m3, -(m1+m2)*orbit.vy/m3, 0];

  let flat = stateToFlat([r1, r2, r3, v1, v2, v3]);
  const dt = orbit.T / numSteps;
  const path1: Vec3[] = [[...r1]];
  const path2: Vec3[] = [[...r2]];
  const path3: Vec3[] = [[...r3]];

  for (let i = 0; i < numSteps; i++) {
    flat = rk4Step(flat, dt, m1, m2, m3);
    const s = flatToState(flat);
    path1.push([...s[0]] as Vec3);
    path2.push([...s[1]] as Vec3);
    path3.push([...s[2]] as Vec3);
  }
  return { path1, path2, path3 };
}

// ---- 3D Projection & Rendering ----

class Camera {
  rotX = -0.4;  // pitch
  rotY = 0.6;   // yaw
  distance = 6;

  project(p: Vec3, cx: number, cy: number, scale: number): [number, number, number] {
    // Rotate around Y then X
    const cosY = Math.cos(this.rotY), sinY = Math.sin(this.rotY);
    const cosX = Math.cos(this.rotX), sinX = Math.sin(this.rotX);

    let x = p[0], y = p[1], z = p[2];
    // Yaw
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;
    // Pitch
    const y1 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;

    // Perspective
    const persp = this.distance / (this.distance + z2);
    return [cx + x1 * scale * persp, cy - y1 * scale * persp, z2];
  }
}

// ---- Main Application ----

const canvas = document.getElementById('canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
const selectEl = document.getElementById('orbit-select') as HTMLSelectElement;
const toggleBtn = document.getElementById('toggle-mode') as HTMLButtonElement;
const resetBtn = document.getElementById('reset-view') as HTMLButtonElement;
const infoEl = document.getElementById('info') as HTMLDivElement;
const speedSlider = document.getElementById('speed') as HTMLInputElement;
const speedVal = document.getElementById('speed-val') as HTMLSpanElement;

const camera = new Camera();
let animated = true;
let animTime = 0;
let speedMult = 1;
let currentOrbit: OrbitData = ORBITS[2]; // O3(1.0) — stable, nice shape
let paths: { path1: Vec3[], path2: Vec3[], path3: Vec3[] } | null = null;
let animFrameId = 0;

// Populate dropdown
function populateSelect() {
  const groups: Record<string, string> = {
    S1: "General 3D Orbits (Table S1)",
    S2: "Choreographic Orbits (Table S2)",
    S3: "Piano-Trio Orbits (Table S3)",
  };
  for (const [key, label] of Object.entries(groups)) {
    const optgroup = document.createElement('optgroup');
    optgroup.label = label;
    for (const orbit of ORBITS.filter(o => o.group === key)) {
      const opt = document.createElement('option');
      opt.value = orbit.name;
      opt.textContent = `${orbit.name} ${orbit.stable ? '(S)' : '(U)'} — m₃=${orbit.m3}`;
      if (orbit === currentOrbit) opt.selected = true;
      optgroup.appendChild(opt);
    }
    selectEl.appendChild(optgroup);
  }
}

function computeNumSteps(T: number): number {
  // Enough for accurate integration, but capped for performance
  const base = 4000;
  const perUnit = 200;
  return Math.min(20000, Math.max(base, Math.round(T * perUnit)));
}

function loadOrbit(orbit: OrbitData) {
  currentOrbit = orbit;
  const numSteps = computeNumSteps(orbit.T);
  paths = integrateOrbit(orbit, numSteps);
  animTime = 0;

  const stabText = orbit.stable
    ? '<span class="stable">Linearly Stable</span>'
    : '<span class="unstable">Linearly Unstable</span>';
  const groupLabels: Record<string, string> = {
    S1: "General 3D orbit",
    S2: "Choreographic orbit (all bodies trace same path)",
    S3: "Piano-trio orbit (two bodies share path)",
  };
  infoEl.innerHTML = `<b>${orbit.name}</b> — ${groupLabels[orbit.group]} — ${stabText}<br>` +
    `m₁=m₂=1, m₃=${orbit.m3} — Period T=${orbit.T.toFixed(4)} — ` +
    `z₀=${orbit.z0.toFixed(6)}, v=(${orbit.vx.toFixed(6)}, ${orbit.vy.toFixed(6)}, ${orbit.vz.toFixed(6)})`;
}

// ---- Drawing ----

// Star colors: mostly white with subtle tints
const STAR_COLORS = {
  // core colors (bright white with tint)
  core1: { r: 255, g: 220, b: 200 },  // warm white (slightly peachy)
  core2: { r: 200, g: 220, b: 255 },  // cool white (slightly blue)
  core3: { r: 255, g: 240, b: 210 },  // pale gold-white
  // dust/trail tint colors
  dust1: { r: 255, g: 180, b: 140 },  // warm dust
  dust2: { r: 150, g: 180, b: 255 },  // cool dust
  dust3: { r: 240, g: 220, b: 160 },  // golden dust
};

function drawAxes(cx: number, cy: number, scale: number) {
  const axisLen = 0.5;
  const labels = ['X', 'Y', 'Z'];
  const colors = ['rgba(100,60,60,0.4)', 'rgba(60,100,60,0.4)', 'rgba(60,60,100,0.4)'];
  const axes: Vec3[] = [[axisLen,0,0],[0,axisLen,0],[0,0,axisLen]];
  const origin = camera.project([0,0,0], cx, cy, scale);

  for (let i = 0; i < 3; i++) {
    const end = camera.project(axes[i], cx, cy, scale);
    ctx.beginPath();
    ctx.moveTo(origin[0], origin[1]);
    ctx.lineTo(end[0], end[1]);
    ctx.strokeStyle = colors[i];
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = colors[i];
    ctx.font = '10px monospace';
    ctx.fillText(labels[i], end[0]+4, end[1]-4);
  }
}

// Draw a glowing star body with radial gradient
function drawStar(pos: Vec3, color: {r:number,g:number,b:number}, cx: number, cy: number, scale: number, massScale: number = 1) {
  const p = camera.project(pos, cx, cy, scale);
  const depthFactor = camera.distance / (camera.distance + p[2]);
  const baseR = 5 * massScale * depthFactor;

  // Outer glow
  const glowR = baseR * 4;
  const glow = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], glowR);
  glow.addColorStop(0, `rgba(${color.r},${color.g},${color.b},0.3)`);
  glow.addColorStop(0.3, `rgba(${color.r},${color.g},${color.b},0.08)`);
  glow.addColorStop(1, `rgba(${color.r},${color.g},${color.b},0)`);
  ctx.beginPath();
  ctx.arc(p[0], p[1], glowR, 0, Math.PI * 2);
  ctx.fillStyle = glow;
  ctx.fill();

  // Bright core
  const core = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], baseR);
  core.addColorStop(0, '#ffffff');
  core.addColorStop(0.4, `rgba(${color.r},${color.g},${color.b},0.9)`);
  core.addColorStop(1, `rgba(${color.r},${color.g},${color.b},0)`);
  ctx.beginPath();
  ctx.arc(p[0], p[1], baseR, 0, Math.PI * 2);
  ctx.fillStyle = core;
  ctx.fill();

  // Tiny white-hot center
  ctx.beginPath();
  ctx.arc(p[0], p[1], baseR * 0.3, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.fill();
}

// Downsample a trail to at most maxPts points, sparse in the tail, dense at the head.
// Returns indices into the original array.
function sparseTrailIndices(n: number, maxPts: number): number[] {
  if (n <= maxPts) {
    const out: number[] = [];
    for (let i = 0; i < n; i++) out.push(i);
    return out;
  }
  const indices: number[] = [];
  // Split into 3 zones: tail 60%, middle 30%, head 10%
  const tailEnd = Math.floor(n * 0.6);
  const midEnd = Math.floor(n * 0.9);
  const tailBudget = Math.floor(maxPts * 0.15);
  const midBudget = Math.floor(maxPts * 0.30);
  const headBudget = maxPts - tailBudget - midBudget;

  // Tail: sparse
  const tailStep = Math.max(1, Math.floor(tailEnd / tailBudget));
  for (let i = 0; i < tailEnd; i += tailStep) indices.push(i);
  // Mid: moderate
  const midStep = Math.max(1, Math.floor((midEnd - tailEnd) / midBudget));
  for (let i = tailEnd; i < midEnd; i += midStep) indices.push(i);
  // Head: dense (every point)
  const headStep = Math.max(1, Math.floor((n - midEnd) / headBudget));
  for (let i = midEnd; i < n; i += headStep) indices.push(i);
  // Always include the very last point
  if (indices[indices.length - 1] !== n - 1) indices.push(n - 1);
  return indices;
}

// Draw a dusty comet-like trail in batched bands for performance.
// Uses sparse sampling in the tail and groups segments by opacity.
function drawDustTrail(path: Vec3[], dust: {r:number,g:number,b:number}, cx: number, cy: number, scale: number, maxAlpha: number = 0.7) {
  if (path.length < 2) return;

  const MAX_TRAIL_PTS = 2000;
  const indices = sparseTrailIndices(path.length, MAX_TRAIL_PTS);
  const m = indices.length;
  if (m < 2) return;

  // Batch into opacity bands (~25 bands)
  const numBands = 25;
  const bandSize = Math.max(1, Math.floor(m / numBands));

  for (let b = 0; b < numBands; b++) {
    const startI = b * bandSize;
    const endI = (b === numBands - 1) ? m - 1 : Math.min((b + 1) * bandSize, m - 1);
    if (startI >= endI) continue;

    // Use the midpoint of the band for alpha/width
    const midFrac = ((startI + endI) / 2) / m; // 0=tail, 1=head
    const alpha = maxAlpha * midFrac * midFrac * midFrac; // cubic fade — more dramatic
    const width = 0.4 + 3.0 * (1 - midFrac); // wider at tail

    ctx.beginPath();
    const p0 = camera.project(path[indices[startI]], cx, cy, scale);
    ctx.moveTo(p0[0], p0[1]);
    for (let i = startI + 1; i <= endI; i++) {
      const p = camera.project(path[indices[i]], cx, cy, scale);
      ctx.lineTo(p[0], p[1]);
    }
    ctx.strokeStyle = `rgba(${dust.r},${dust.g},${dust.b},${alpha})`;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

// Draw a faint full-orbit ghost path
function drawGhostPath(path: Vec3[], dust: {r:number,g:number,b:number}, cx: number, cy: number, scale: number, alpha: number = 0.08) {
  if (path.length < 2) return;
  ctx.beginPath();
  const p0 = camera.project(path[0], cx, cy, scale);
  ctx.moveTo(p0[0], p0[1]);
  for (let i = 1; i < path.length; i++) {
    const p = camera.project(path[i], cx, cy, scale);
    ctx.lineTo(p[0], p[1]);
  }
  ctx.strokeStyle = `rgba(${dust.r},${dust.g},${dust.b},${alpha})`;
  ctx.lineWidth = 0.8;
  ctx.stroke();
}

// Draw a static full path with subtle glow
function drawStaticPath(path: Vec3[], dust: {r:number,g:number,b:number}, cx: number, cy: number, scale: number) {
  if (path.length < 2) return;
  // Wider faint glow layer
  ctx.beginPath();
  const p0 = camera.project(path[0], cx, cy, scale);
  ctx.moveTo(p0[0], p0[1]);
  for (let i = 1; i < path.length; i++) {
    const p = camera.project(path[i], cx, cy, scale);
    ctx.lineTo(p[0], p[1]);
  }
  ctx.strokeStyle = `rgba(${dust.r},${dust.g},${dust.b},0.15)`;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Brighter thin core
  ctx.beginPath();
  ctx.moveTo(p0[0], p0[1]);
  for (let i = 1; i < path.length; i++) {
    const p = camera.project(path[i], cx, cy, scale);
    ctx.lineTo(p[0], p[1]);
  }
  ctx.strokeStyle = `rgba(${dust.r},${dust.g},${dust.b},0.5)`;
  ctx.lineWidth = 1;
  ctx.stroke();
}

function drawInitialMarker(pos: Vec3, color: {r:number,g:number,b:number}, cx: number, cy: number, scale: number) {
  const p = camera.project(pos, cx, cy, scale);
  // Small glowing dot
  const glow = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 6);
  glow.addColorStop(0, `rgba(255,255,255,0.6)`);
  glow.addColorStop(0.5, `rgba(${color.r},${color.g},${color.b},0.3)`);
  glow.addColorStop(1, `rgba(${color.r},${color.g},${color.b},0)`);
  ctx.beginPath();
  ctx.arc(p[0], p[1], 6, 0, Math.PI * 2);
  ctx.fillStyle = glow;
  ctx.fill();
}

function getAutoScale(): number {
  if (!paths) return 150;
  let maxR = 0;
  for (const path of [paths.path1, paths.path2, paths.path3]) {
    for (const p of path) {
      const r = Math.sqrt(p[0]*p[0] + p[1]*p[1] + p[2]*p[2]);
      if (r > maxR) maxR = r;
    }
  }
  return Math.min(280, Math.max(80, 300 / (maxR + 0.5)));
}

function render() {
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2;
  ctx.clearRect(0, 0, W, H);

  if (!paths) return;

  const scale = getAutoScale();

  drawAxes(cx, cy, scale);

  if (!animated) {
    // Static: draw full paths with glow
    drawStaticPath(paths.path1, STAR_COLORS.dust1, cx, cy, scale);
    drawStaticPath(paths.path2, STAR_COLORS.dust2, cx, cy, scale);
    drawStaticPath(paths.path3, STAR_COLORS.dust3, cx, cy, scale);

    // Draw initial position markers
    drawInitialMarker(paths.path1[0], STAR_COLORS.core1, cx, cy, scale);
    drawInitialMarker(paths.path2[0], STAR_COLORS.core2, cx, cy, scale);
    drawInitialMarker(paths.path3[0], STAR_COLORS.core3, cx, cy, scale);
  } else {
    // Animated: dusty comet trails + glowing star bodies
    const n = paths.path1.length;
    const frac = (animTime % currentOrbit.T) / currentOrbit.T;
    const idx = Math.floor(frac * (n - 1));

    // Faint ghost of full orbit
    drawGhostPath(paths.path1, STAR_COLORS.dust1, cx, cy, scale, 0.06);
    drawGhostPath(paths.path2, STAR_COLORS.dust2, cx, cy, scale, 0.06);
    drawGhostPath(paths.path3, STAR_COLORS.dust3, cx, cy, scale, 0.06);

    // Dusty comet trails — wrap across orbit boundary
    const desiredTrail = Math.floor(n * 0.85);
    let trail1: Vec3[], trail2: Vec3[], trail3: Vec3[];
    if (idx >= desiredTrail) {
      trail1 = paths.path1.slice(idx - desiredTrail, idx + 1);
      trail2 = paths.path2.slice(idx - desiredTrail, idx + 1);
      trail3 = paths.path3.slice(idx - desiredTrail, idx + 1);
    } else {
      // Wrap: take end of previous orbit + start of current
      const fromEnd = desiredTrail - idx;
      trail1 = [...paths.path1.slice(n - 1 - fromEnd, n - 1), ...paths.path1.slice(0, idx + 1)];
      trail2 = [...paths.path2.slice(n - 1 - fromEnd, n - 1), ...paths.path2.slice(0, idx + 1)];
      trail3 = [...paths.path3.slice(n - 1 - fromEnd, n - 1), ...paths.path3.slice(0, idx + 1)];
    }
    if (trail1.length > 1) {
      drawDustTrail(trail1, STAR_COLORS.dust1, cx, cy, scale, 0.6);
      drawDustTrail(trail2, STAR_COLORS.dust2, cx, cy, scale, 0.6);
      drawDustTrail(trail3, STAR_COLORS.dust3, cx, cy, scale, 0.6);
    }

    // Glowing star bodies
    drawStar(paths.path1[idx], STAR_COLORS.core1, cx, cy, scale);
    drawStar(paths.path2[idx], STAR_COLORS.core2, cx, cy, scale);
    const m3scale = currentOrbit.m3 === 1 ? 1 : 0.7;
    drawStar(paths.path3[idx], STAR_COLORS.core3, cx, cy, scale, m3scale);
  }
}

let lastTime = 0;
function animate(time: number) {
  if (lastTime === 0) lastTime = time;
  const dt = (time - lastTime) / 1000;
  lastTime = time;

  if (animated) {
    animTime += dt * speedMult * 2; // scale for visual speed
  }

  render();
  animFrameId = requestAnimationFrame(animate);
}

// ---- Event handlers ----

// Mouse drag for rotation
let dragging = false;
let lastMX = 0, lastMY = 0;

canvas.addEventListener('mousedown', (e) => {
  dragging = true;
  lastMX = e.clientX;
  lastMY = e.clientY;
});

window.addEventListener('mousemove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - lastMX;
  const dy = e.clientY - lastMY;
  camera.rotY += dx * 0.008;
  camera.rotX += dy * 0.008;
  camera.rotX = Math.max(-Math.PI/2, Math.min(Math.PI/2, camera.rotX));
  lastMX = e.clientX;
  lastMY = e.clientY;
});

window.addEventListener('mouseup', () => { dragging = false; });

// Zoom with scroll
canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  camera.distance += e.deltaY * 0.005;
  camera.distance = Math.max(2, Math.min(20, camera.distance));
}, { passive: false });

// Touch support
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
    camera.rotY += dx * 0.008;
    camera.rotX += dy * 0.008;
    camera.rotX = Math.max(-Math.PI/2, Math.min(Math.PI/2, camera.rotX));
    lastTouchX = e.touches[0].clientX;
    lastTouchY = e.touches[0].clientY;
  } else if (e.touches.length === 2) {
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    const dist = Math.sqrt(dx*dx + dy*dy);
    camera.distance += (lastTouchDist - dist) * 0.02;
    camera.distance = Math.max(2, Math.min(20, camera.distance));
    lastTouchDist = dist;
  }
}, { passive: false });

// Controls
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
  camera.rotX = -0.4;
  camera.rotY = 0.6;
  camera.distance = 6;
  animTime = 0;
});

speedSlider.addEventListener('input', () => {
  speedMult = parseFloat(speedSlider.value);
  speedVal.textContent = speedMult.toFixed(1) + 'x';
});

// ---- Init ----
populateSelect();
loadOrbit(currentOrbit);
requestAnimationFrame(animate);
