# Three-Body Problem Visualizer

Browser-based visualizer for periodic orbits of the gravitational three-body problem. No libraries, no frameworks — just HTML canvas, TypeScript, and Newton's law of gravitation.

Two pages:

- **`index.html`** — 3D periodic orbits (31 orbits from Li & Liao 2025)
- **`index2d.html`** — 2D planar periodic orbits (26 orbits from Li & Liao 2017, 2021)

Serve locally with `python3 -m http.server 8000` and open `http://localhost:8000`.

## What you see

Bodies are rendered as glowing stars (white-hot cores with warm/cool tints) leaving dusty, fading comet trails that span ~85% of the orbit and wrap seamlessly across the loop boundary. The trails are sparser and wider at the tail, dense and thin near the head.

Each orbit is computed on page load by numerically integrating the equations of motion from published initial conditions. You can toggle between animated and static views, adjust speed, and rotate (3D) or pan/zoom (2D).

## Implementation notes

### Physics

The equations of motion are Newton's gravitational law for three bodies:

$$\ddot{\mathbf{r}}_i = -\sum_{j \neq i} m_j \frac{\mathbf{r}_i - \mathbf{r}_j}{|\mathbf{r}_i - \mathbf{r}_j|^3}$$

The 3D visualizer uses a fixed-step RK4 integrator, which works well because the 3D orbits from the paper don't have extremely close approaches.

The 2D visualizer uses an **adaptive-step RK4** with Richardson extrapolation (step doubling). This was necessary because many planar orbits have near-collision passes where bodies approach within 0.007 of each other, causing gravitational forces to spike by orders of magnitude. A fixed-step integrator diverges catastrophically in these cases. The adaptive integrator automatically shrinks the timestep during close approaches and grows it during calm segments, maintaining a tolerance of 1e-10.

### Rendering performance

The comet trails are drawn efficiently using three techniques:

1. **Sparse tail sampling** — The oldest 60% of the trail is drawn with only 15% of the point budget. The middle 30% gets 30%, and the newest 10% gets the remaining 55%. This matches visual perception: you can't see the difference in a fading tail, but you notice jagged lines near the bright head.

2. **Batched opacity bands** — Instead of one draw call per segment (which would be ~100k calls for long orbits), segments are grouped into ~25 bands of constant opacity, each drawn as a single polyline. This cuts draw calls by ~4000x.

3. **Capped integration density** — Integration steps are capped at 20k regardless of orbit period, and rendered trail points at 2000.

### 3D projection

The 3D view uses simple perspective projection onto a 2D canvas with mouse-drag rotation (yaw + pitch) and scroll-wheel zoom. No WebGL, no Three.js — just `ctx.lineTo()` and `ctx.arc()` with `createRadialGradient()` for the star glow effect.

## Data sources

All initial conditions come from the work of Xiaoming Li and Shijun Liao at Shanghai Jiao Tong University.

### 3D orbits (`index.html`)

From Tables S1, S2, and S3 of:

> Xiaoming Li and Shijun Liao, "Discovery of 10,059 new three-dimensional periodic orbits of general three-body problem," 2025. [arXiv:2508.08568](https://arxiv.org/abs/2508.08568)

Three categories of orbits:
- **Table S1** — General 3D periodic orbits with various masses (m3 = 0.6 to 1.2)
- **Table S2** — Choreographic orbits where all three equal-mass bodies trace the same closed path
- **Table S3** — "Piano-trio" orbits where two bodies share one path and the third traces a different one

### 2D orbits (`index2d.html`)

**Equal-mass orbits** (classes I.A, I.B, II.A, II.B, II.C) from:

> Xiaoming Li and Shijun Liao, "More than six hundred new families of Newtonian periodic planar collisionless three-body orbits," *Science China Physics, Mechanics & Astronomy*, 60, 129511 (2017). [arXiv:1705.00527](https://arxiv.org/abs/1705.00527)

I.A.1 is the famous **Figure-8 orbit** originally discovered by Moore (1993) and proven by Chenciner & Montgomery (2000).

**Stable unequal-mass orbits** from:

> Xiaoming Li, Xiaochen Li, and Shijun Liao, "One family of 13315 stable periodic orbits of non-hierarchical unequal-mass triple systems," *Science China Physics, Mechanics & Astronomy*, 64, 219511 (2021). [arXiv:2007.10184](https://arxiv.org/abs/2007.10184)

All orbit data is also available at [github.com/sjtu-liao/three-body](https://github.com/sjtu-liao/three-body).
