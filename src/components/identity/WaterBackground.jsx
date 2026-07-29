'use client';

import { useRef, useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

// ─── Quality tiers ──────────────────────────────────────────────────────────
// One shader source is compiled per mount, tuned to the detected tier —
// not a runtime branch inside a single "do everything" shader. WebGL1
// GLSL loop bounds must be compile-time constants anyway (see CAUSTIC_
// ITERS/RIPPLE_COUNT templating below), so a fixed-per-tier shader is
// both the correct approach and the fastest one: a Low-tier device
// genuinely never executes the Ultra-tier instruction count, instead of
// executing it and discarding the result behind a branch.
//
//   causticIters — loop count in the ray-convergence caustic() function
//                  (fine woven-net detail vs. GPU cost per pixel)
//   rippleCount  — max simultaneous ripples (uniform array size + the
//                  per-ripple loop in rippleH())
//   dprCap       — backing-store resolution ceiling
//   frameSkip    — 0 = draw every rAF tick; 1 = draw every other tick
//                  (~half the display refresh rate, still time-correct
//                  motion since elapsed uses real clock time, not frame
//                  count — see loop() below)
const TIERS = {
  ultra:  { causticIters: 5, rippleCount: 12, dprCap: 2.5,  frameSkip: 0 },
  high:   { causticIters: 5, rippleCount: 10, dprCap: 2,    frameSkip: 0 },
  medium: { causticIters: 4, rippleCount: 8,  dprCap: 1.75, frameSkip: 0 },
  low:    { causticIters: 3, rippleCount: 5,  dprCap: 1,    frameSkip: 1 },
};

/**
 * Desktop → 'ultra'. iPhone/iPad → 'high' ("nearly identical to
 * desktop" per spec — iOS Safari's WebGL driver is consistently solid
 * across the whole device range, so it doesn't need the Android-style
 * flagship/low-end split). Android has no official "is this a
 * flagship" API, so hardwareConcurrency/deviceMemory (Chrome-only —
 * undefined elsewhere, treated as capable rather than penalized) is a
 * heuristic, not a lookup table.
 */
function detectQualityTier() {
  if (typeof navigator === 'undefined') return 'high';

  const ua = navigator.userAgent || '';
  const isIOS = /iPhone|iPad|iPod/i.test(ua)
    || (navigator.platform === 'MacIntel' && (navigator.maxTouchPoints || 0) > 1); // iPadOS reports as Mac
  const isAndroid = /Android/i.test(ua);
  const isMobile  = isAndroid || isIOS || /Mobi/i.test(ua);

  if (!isMobile) return 'ultra';
  if (isIOS) return 'high';

  const cores = navigator.hardwareConcurrency || 8;
  const mem   = navigator.deviceMemory; // undefined on non-Chrome
  const isLowEnd = cores <= 4 || (mem !== undefined && mem <= 3);
  return isLowEnd ? 'low' : 'medium';
}

// Known low-end mobile GPU families, matched against
// WEBGL_debug_renderer_info when available (many browsers now mask or
// omit this for privacy — a miss just means we keep the navigator-based
// tier, so this only ever downgrades, never upgrades, and is purely a
// bonus signal, not a requirement). Checked once, before shader
// compilation, so there's never a need to recompile mid-session.
const WEAK_GPU_RE = /(mali-4|mali-t6|mali-t7|adreno\s*(2|3)\d\d|powervr\s*sgx|videocore\s*iv)/i;
function isKnownWeakGPU(gl) {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const renderer = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '';
    return WEAK_GPU_RE.test(renderer);
  } catch {
    return false;
  }
}

// ─── Vertex shader ────────────────────────────────────────────────────────────
const VERT = `
attribute vec2 a_pos;
varying   vec2 v_uv;
void main() {
  v_uv        = vec2(a_pos.x * 0.5 + 0.5, -a_pos.y * 0.5 + 0.5);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// ─── Fragment shader ──────────────────────────────────────────────────────────
// causticIters/rippleCount are templated in as GLSL literals (not
// uniforms) — WebGL1 GLSL ES requires `for` loop bounds to be
// compile-time constant expressions, so this is the only way to
// actually shrink the instruction count per tier rather than just
// branching around unused work.
//
// #ifdef GL_FRAGMENT_PRECISION_HIGH — defined as 1 on hardware that
// supports 32-bit highp floats in the fragment stage. Android mediump
// is genuinely 16-bit on Mali/Adreno: at |x| > ~100 the sin/cos
// arguments used in the caustic loop lose 0.2–0.4 rad of precision,
// turning the fine caustic net into visible banding. highp fixes this
// with no extra shader cost.
function buildFragmentShader({ causticIters, rippleCount }) {
  return `
#ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
#else
  precision mediump float;
#endif
varying vec2 v_uv;

uniform float u_time;
uniform vec2  u_res;
uniform float u_dark;
uniform vec4  u_rip[${rippleCount}];

vec2 h2(vec2 p) {
  p = vec2(dot(p, vec2(127.1,311.7)), dot(p, vec2(269.5,183.3)));
  return fract(sin(p) * 43758.5453);
}
float gnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = dot(h2(i)            - 0.5, f            );
  float b = dot(h2(i+vec2(1,0))  - 0.5, f-vec2(1,0) );
  float c = dot(h2(i+vec2(0,1))  - 0.5, f-vec2(0,1) );
  float d = dot(h2(i+vec2(1,1))  - 0.5, f-vec2(1,1) );
  return 0.5 + mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2  m = mat2(1.6, 1.2, -1.2, 1.6);
  v += a * gnoise(p); p = m * p; a *= 0.5;
  v += a * gnoise(p); p = m * p; a *= 0.5;
  v += a * gnoise(p);
  return v;
}

float caustic(vec2 uv, float t) {
  float ar  = u_res.x / u_res.y;
  vec2  uv2 = uv * vec2(ar, 1.0);
  vec2  p   = mod(uv2 * 6.28318, 6.28318) - 250.0;
  vec2  i   = p;
  float c   = 1.0;
  float inten = 0.005;
  for (int n = 0; n < ${causticIters}; n++) {
    float tn = t * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(cos(tn - i.x) + sin(tn + i.y), sin(tn - i.y) + cos(tn + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + tn) / inten), p.y / (cos(i.y + tn) / inten)));
  }
  c /= ${causticIters}.0;
  c = 1.17 - pow(c, 1.4);
  return clamp(pow(abs(c), 8.0), 0.0, 1.0);
}

float waveH(vec2 uv, float t) {
  float ar = u_res.x / u_res.y;
  vec2 p   = uv * vec2(ar, 1.0);
  float h  = 0.0;
  h += sin(dot(p, vec2( 2.1,  1.7)) + t * 0.55) * 0.22;
  h += sin(dot(p, vec2(-1.4,  2.5)) + t * 0.42) * 0.16;
  h += sin(dot(p, vec2( 3.2, -1.1)) + t * 0.72) * 0.10;
  h += sin(dot(p, vec2( 0.9,  3.3)) + t * 0.50) * 0.12;
  h += sin(dot(p, vec2(-2.6,  0.8)) - t * 0.60) * 0.08;
  return h;
}

float rippleH(vec2 uv, float t) {
  float ar = u_res.x / u_res.y;
  vec2 sc  = vec2(ar, 1.0);
  float h  = 0.0;
  for (int i = 0; i < ${rippleCount}; i++) {
    vec4  r   = u_rip[i];
    float age = t - r.z;
    float gate = step(0.001, r.w) * step(0.0, age) * (1.0 - step(4.5, age));
    float d   = length((uv - r.xy) * sc);
    float wf  = d - age * 0.36;
    float env = exp(-d * 2.4) * exp(-age * 1.1) * r.w;
    float osc = sin(wf * 30.0) * smoothstep(0.025, 0.0, wf);
    h += osc * env * gate;
  }
  return h;
}

void main() {
  float t  = u_time * 0.50;
  vec2  uv = v_uv;

  float e  = 0.003;
  float h  = waveH(uv,             t) + rippleH(uv,             u_time);
  float hx = waveH(uv+vec2(e,0.0), t) + rippleH(uv+vec2(e,0.0), u_time);
  float hy = waveH(uv+vec2(0.0,e), t) + rippleH(uv+vec2(0.0,e), u_time);

  vec3 norm = normalize(vec3((h - hx) / e * 0.034, (h - hy) / e * 0.034, 1.0));

  float c = caustic(uv + norm.xy * 0.016, t * 1.5);

  float tilt = 1.0 - abs(norm.z);
  float refl = clamp(tilt * 8.0, 0.0, 1.0);

  vec3 baseL = vec3(0.986, 0.991, 0.999);
  vec3 skyL  = vec3(0.750, 0.840, 0.940);
  vec3 baseD = vec3(0.038, 0.052, 0.088);
  vec3 skyD  = vec3(0.120, 0.220, 0.420);

  vec3 base       = mix(baseL, baseD, u_dark);
  vec3 sky        = mix(skyL,  skyD,  u_dark);
  float skyMix    = mix(0.028, 0.090, u_dark);
  float causticFloor = mix(0.940, 0.560, u_dark);
  float sparkleAmt   = mix(0.050, 0.130, u_dark);

  vec3 col = mix(base, sky, refl * skyMix);
  col *= mix(causticFloor, 1.0, c);
  col += pow(c, 6.0) * sparkleAmt;
  col  = clamp(col, 0.0, 1.0);

  gl_FragColor = vec4(col, 1.0);
}
`;
}

// ─── WebGL helpers ─────────────────────────────────────────────────────────────
function makeShader(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[WaterBg] Shader compile error:', gl.getShaderInfoLog(s));
    }
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function makeProgram(gl, vert, frag) {
  const p = gl.createProgram();
  gl.attachShader(p, vert);
  gl.attachShader(p, frag);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[WaterBg] Program link error:', gl.getProgramInfoLog(p));
    }
    gl.deleteProgram(p);
    return null;
  }
  return p;
}

// ─── Component ────────────────────────────────────────────────────────────────
/**
 * @param {{ strength?: number; fixed?: boolean }} props
 * - strength: desktop mouse-ripple intensity (0–1).
 * - fixed: true for the single page-level shared instance (Home —
 *   position:fixed, covers the whole viewport, behind Hero/Projects/
 *   Contact/Footer continuously). false (default) for a local instance
 *   scoped to its own positioned parent (the compact Contact variant on
 *   every other page) — position:absolute, matches the parent's box.
 */
export default function WaterBackground({ strength = 0.72, fixed = false }) {
  const canvasRef      = useRef(null);
  const prefersReduced = useReducedMotion();
  const strengthRef    = useRef(strength);
  useEffect(() => { strengthRef.current = strength; }, [strength]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // ── Reduced motion: single static fill ───────────────────────────────────
    if (prefersReduced) {
      const isDark = document.documentElement.dataset.theme === 'dark';
      const ctx2   = canvas.getContext('2d');
      if (ctx2) {
        const rect    = canvas.getBoundingClientRect();
        canvas.width  = Math.round(rect.width  || canvas.offsetWidth  || 360);
        canvas.height = Math.round(rect.height || canvas.offsetHeight || 600);
        ctx2.fillStyle = isDark ? 'rgb(10,13,22)' : 'rgb(252,253,255)';
        ctx2.fillRect(0, 0, canvas.width, canvas.height);
      }
      return;
    }

    // ── WebGL context ─────────────────────────────────────────────────────────
    // alpha:true — canvas stays transparent on shader-compile failure so
    // the page's own background shows through cleanly instead of going
    // black. powerPreference intentionally left at 'default' — 'low-power'
    // on some Android drivers selects reduced-precision rendering paths
    // (found the hard way: don't reintroduce it as an Android "optimization").
    const ctxOpts = { alpha: true, antialias: false, depth: false, stencil: false };
    const gl = canvas.getContext('webgl', ctxOpts)
            || canvas.getContext('experimental-webgl', ctxOpts);
    if (!gl) return;

    // ── Quality tier — settled once, before any shader compiles, so
    // there's never a mid-session recompile. ──────────────────────────────────
    let tierName = detectQualityTier();
    if (isKnownWeakGPU(gl) && tierName !== 'low') tierName = 'low';
    const tier = TIERS[tierName];
    const N    = tier.rippleCount;

    const vert = makeShader(gl, gl.VERTEX_SHADER,   VERT);
    const frag = makeShader(gl, gl.FRAGMENT_SHADER, buildFragmentShader(tier));
    if (!vert || !frag) return;

    const prog = makeProgram(gl, vert, frag);
    if (!prog) return;
    gl.useProgram(prog);

    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, -1,   1, -1,  -1,  1,
      -1,  1,   1, -1,   1,  1,
    ]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations — read once, reused every frame (never re-queried
    // in the render loop).
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes  = gl.getUniformLocation(prog, 'u_res');
    const uDark = gl.getUniformLocation(prog, 'u_dark');
    const uRip  = gl.getUniformLocation(prog, 'u_rip[0]');

    // ── Ripple ring buffer — one persistent, reused Float32Array; never
    // reallocated per frame or per ripple. ─────────────────────────────────────
    const ripData = new Float32Array(N * 4);
    let   ripIdx  = 0;
    let   elapsed = 0;

    function addRipple(uvX, uvY, str) {
      const s      = (ripIdx % N) * 4;
      ripData[s]   = uvX;
      ripData[s+1] = uvY;
      ripData[s+2] = elapsed;
      ripData[s+3] = str;
      ripIdx++;
    }

    // ── Resize ────────────────────────────────────────────────────────────────
    // DPR is capped per quality tier (see TIERS above) — this is the
    // single biggest lever for Android GPU load, since fill-rate cost
    // scales with the square of resolution. Rendering below the true
    // device ratio previously caused browser upscale blur; the tiers are
    // chosen high enough on each device class to stay crisp while
    // capping the worst case (3x/4x DPR Android panels).
    let lastCssW = 0, lastCssH = 0;
    // Android Chrome's address bar collapses *while the page is being
    // scrolled*, which keeps changing the fixed canvas's box (inset:0 —
    // it IS the viewport) mid-gesture. Every settled resize() call below
    // reallocates the GL drawing buffer, a real GPU-side stall — on
    // Samsung/Mali that reads as the scroll freezing. iOS's dynamic
    // toolbar doesn't drive resize the same way, so it never hits this.
    // A height-only change under one toolbar's worth of pixels is
    // treated as toolbar motion, not a real resize: skipped, and the
    // browser just stretches the existing raster to fill the new CSS
    // box in the meantime — invisible on a pattern with no straight
    // edges or text. A real orientation change or resize always changes
    // width too, so it's never caught by this skip.
    const TOOLBAR_SLOP_PX = 150;
    function resize() {
      const rect = canvas.getBoundingClientRect();
      // Guard: ResizeObserver can fire before layout is complete on Android
      // (returns 0×0). Fall back to offsetWidth/Height which settle sooner.
      const w = rect.width  || canvas.offsetWidth  || 0;
      const h = rect.height || canvas.offsetHeight || 0;
      if (!w || !h) return;

      // Fixed (page-level) instance always measures the full viewport —
      // relevant on mobile browsers where getBoundingClientRect can
      // under-report height by the address-bar's height during a resize.
      const cssW = fixed ? Math.max(w, window.innerWidth)  : w;
      const cssH = fixed ? Math.max(h, window.innerHeight) : h;

      if (fixed && cssW === lastCssW && Math.abs(cssH - lastCssH) < TOOLBAR_SLOP_PX) {
        return;
      }
      lastCssW = cssW; lastCssH = cssH;

      const dpr = Math.min(window.devicePixelRatio || 1, tier.dprCap);
      canvas.width  = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    }

    // ── Theme watcher ─────────────────────────────────────────────────────────
    let isDark = document.documentElement.dataset.theme === 'dark' ? 1.0 : 0.0;
    const mo = new MutationObserver(() => {
      isDark = document.documentElement.dataset.theme === 'dark' ? 1.0 : 0.0;
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // ── Mobile autonomous drift ──────────────────────────────────────────────
    // Mobile never simulates mouse movement (no ripple-on-tap mimicking a
    // click) — instead 1–2 very slow, wandering sources emit gentle,
    // low-strength ripples on their own. Reuses the exact same rippleH
    // shader path real interaction uses, so it costs nothing extra on the
    // GPU; the only added cost is a couple of Math.sin calls per second
    // on the JS side.
    const isFine = window.matchMedia('(pointer: fine)').matches;
    let driftTimer = 0;
    function scheduleDrift() {
      const delay = 4200 + Math.random() * 3600; // 4.2–7.8s apart
      driftTimer = window.setTimeout(() => {
        const t  = elapsed * 0.15;
        const x  = 0.3 + 0.4 * (0.5 + 0.5 * Math.sin(t * 0.7 + 1.3));
        const y  = 0.3 + 0.4 * (0.5 + 0.5 * Math.cos(t * 0.5 + 0.6));
        addRipple(x, y, 0.16 + Math.random() * 0.08);
        scheduleDrift();
      }, delay);
    }

    // ── Animation loop ────────────────────────────────────────────────────────
    let rafId    = 0;
    let paused   = false;
    let frameNum = 0;
    const t0     = performance.now();

    function loop(nowMs) {
      rafId = requestAnimationFrame(loop);
      if (paused) return;

      elapsed = (nowMs - t0) / 1000;

      // Low tier draws every other frame (~30fps on a 60Hz display) —
      // elapsed still uses wall-clock time, so motion speed stays
      // correct; only the update *frequency* drops, not the pace.
      frameNum++;
      if (tier.frameSkip && (frameNum % (tier.frameSkip + 1) !== 0)) return;

      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uDark, isDark);
      gl.uniform4fv(uRip,  ripData);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    // ── Events ────────────────────────────────────────────────────────────────
    function onMouseMove(e) {
      const rect = canvas.getBoundingClientRect();
      const x    = e.clientX - rect.left;
      const y    = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
      addRipple(x / rect.width, y / rect.height, strengthRef.current);
    }

    function onVisible() { paused = document.hidden; }

    // ── ResizeObserver — debounced 80ms ───────────────────────────────────────
    // On Android, ResizeObserver can fire several times during a resize/
    // rotation before the layout settles. Debouncing avoids thrashing the
    // canvas dimensions and avoids the intermediate 0×0 reads.
    let resizeTimer = 0;
    function scheduleResize(delay) {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, delay);
    }

    // ── Orientation change ─────────────────────────────────────────────────────
    // On Android Chrome, getBoundingClientRect() returns stale dimensions for
    // up to ~150ms after orientationchange fires. Give it 200ms to settle.
    const onOrient = () => scheduleResize(200);

    const ro = new ResizeObserver(() => scheduleResize(80));
    // Visibility pause — meaningful for the compact (position:absolute,
    // scrolls normally) usage, which genuinely leaves the viewport. For
    // the fixed page-level instance this just never reports false (a
    // fixed element can't scroll out of the viewport by definition),
    // which is harmless — "only render while visible" is naturally
    // already true for it.
    const io = new IntersectionObserver(
      ([entry]) => {
        paused = !entry.isIntersecting;
        if (entry.isIntersecting) scheduleResize(0);
      },
      { threshold: 0 }
    );

    ro.observe(canvas);
    io.observe(canvas);

    resize();
    rafId = requestAnimationFrame(loop);

    if (isFine) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    } else {
      scheduleDrift();
    }
    window.addEventListener('orientationchange', onOrient);
    document.addEventListener('visibilitychange', onVisible);
    // No separate window 'resize' listener needed even for the fixed
    // (page-level) instance — its CSS is inset:0, so the canvas's own
    // rendered box already changes size with the viewport, and the
    // ResizeObserver above (which watches the canvas itself) already
    // catches that.

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      clearTimeout(driftTimer);
      ro.disconnect();
      mo.disconnect();
      io.disconnect();
      if (isFine) window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('orientationchange', onOrient);
      document.removeEventListener('visibilitychange', onVisible);
      gl.deleteProgram(prog);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      gl.deleteBuffer(quad);
    };
  }, [prefersReduced, fixed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={fixed ? 'water-bg water-bg--fixed' : 'water-bg'}
    />
  );
}
