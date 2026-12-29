'use client';

import { useRef, useEffect } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// ─── Quality tiers ──────────────────────────────────────────────────────────
// One shader source is compiled per mount, tuned to the detected tier —
// not a runtime branch inside a single "do everything" shader. WebGL1
// GLSL loop bounds must be compile-time constants anyway (see the
// templating in buildFragmentShader), so a fixed-per-tier shader is both
// the correct approach and the fastest one: a Low-tier device genuinely
// never executes the Ultra-tier instruction count.
//
//   causticIters — loop count in the ray-convergence caustic() function
//   rippleCount  — max simultaneous ripples (uniform array size)
//   dprCap       — backing-store resolution ceiling
//   frameSkip    — 0 = draw every rAF tick; 1 = draw every other tick
type Tier = {
  causticIters: number;
  rippleCount: number;
  dprCap: number;
  frameSkip: number;
};

const TIERS: Record<string, Tier> = {
  ultra: { causticIters: 5, rippleCount: 12, dprCap: 2.5, frameSkip: 0 },
  high: { causticIters: 5, rippleCount: 10, dprCap: 2, frameSkip: 0 },
  medium: { causticIters: 4, rippleCount: 8, dprCap: 1.75, frameSkip: 0 },
  low: { causticIters: 3, rippleCount: 5, dprCap: 1, frameSkip: 1 },
};

/**
 * Desktop → 'ultra'. iPhone/iPad → 'high' (iOS Safari's WebGL driver is
 * consistently solid across the device range, so it doesn't need the
 * Android-style flagship/low-end split). Android has no official "is
 * this a flagship" API, so hardwareConcurrency/deviceMemory is a
 * heuristic, not a lookup table.
 */
function detectQualityTier(): keyof typeof TIERS {
  if (typeof navigator === 'undefined') return 'high';

  const ua = navigator.userAgent || '';
  const isIOS =
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && (navigator.maxTouchPoints || 0) > 1); // iPadOS reports as Mac
  const isAndroid = /Android/i.test(ua);
  const isMobile = isAndroid || isIOS || /Mobi/i.test(ua);

  if (!isMobile) return 'ultra';
  if (isIOS) return 'high';

  const cores = navigator.hardwareConcurrency || 8;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const isLowEnd = cores <= 4 || (mem !== undefined && mem <= 3);
  return isLowEnd ? 'low' : 'medium';
}

// Known low-end mobile GPU families. Many browsers now mask this for
// privacy — a miss just keeps the navigator-based tier, so this only
// ever downgrades, never upgrades.
const WEAK_GPU_RE = /(mali-4|mali-t6|mali-t7|adreno\s*(2|3)\d\d|powervr\s*sgx|videocore\s*iv)/i;
function isKnownWeakGPU(gl: WebGLRenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const renderer: string = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '';
    return WEAK_GPU_RE.test(renderer);
  } catch {
    return false;
  }
}

// ─── Vertex shader ──────────────────────────────────────────────────────────
const VERT = `
attribute vec2 a_pos;
varying   vec2 v_uv;
void main() {
  v_uv        = vec2(a_pos.x * 0.5 + 0.5, -a_pos.y * 0.5 + 0.5);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// ─── Fragment shader ────────────────────────────────────────────────────────
// causticIters/rippleCount are templated in as GLSL literals (not
// uniforms) — WebGL1 GLSL ES requires `for` loop bounds to be
// compile-time constant expressions.
//
// PATTERN = the live site's, character for character (restored from
// commit da0a2c3). Do not "tidy" it: caustic, waveH and rippleH each
// carry their own aspect-ratio correction, and the look depends on
// their exact constants.
//
// COLOUR = DESIGN.md → WATER BACKGROUND, verbatim.
//
// The two are independent, which is why they can both be followed.
function buildFragmentShader({ causticIters, rippleCount }: Tier): string {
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
uniform vec2  u_ptr;     // smoothed pointer, in uv
uniform float u_ptrAmt;  // 0 when still, 1 while moving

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
    // Soft swell, no travelling ring. Only the mobile drift feeds
    // this now; the pointer uses ptrH below.
    h += exp(-d * d * 30.0) * exp(-age * 1.2) * r.w * gate * 0.5;
  }
  return h;
}

// A single soft pool that follows the pointer. No rings: it just
// lifts the surface where the cursor is, so the caustics bend and
// drift there. u_ptr is lerped on the JS side and u_ptrAmt fades to
// zero when the pointer stops, so the water settles instead of
// holding a permanent dent.
float ptrH(vec2 uv) {
  float ar = u_res.x / u_res.y;
  float d  = length((uv - u_ptr) * vec2(ar, 1.0));
  // Tuned per theme. Light water is almost white and its caustic
  // floor only dips a few percent, so a disturbance barely shows
  // unless it is pushed harder and spread wider. Dark water already
  // carries strong caustics and sparkle, so the same push there
  // would look like a blob — it gets a smaller, tighter pool.
  float amp    = mix(0.90, 0.38, u_dark);
  float spread = mix(13.0, 22.0, u_dark);
  return exp(-d * d * spread) * u_ptrAmt * amp;
}

void main() {
  float t  = u_time * 0.50;
  vec2  uv = v_uv;

  float e  = 0.003;
  float h  = waveH(uv,             t) + rippleH(uv,             u_time) + ptrH(uv);
  float hx = waveH(uv+vec2(e,0.0), t) + rippleH(uv+vec2(e,0.0), u_time) + ptrH(uv+vec2(e,0.0));
  float hy = waveH(uv+vec2(0.0,e), t) + rippleH(uv+vec2(0.0,e), u_time) + ptrH(uv+vec2(0.0,e));

  vec3 norm = normalize(vec3((h - hx) / e * 0.034, (h - hy) / e * 0.034, 1.0));

  float c = caustic(uv + norm.xy * 0.016, t * 1.5);

  float tilt = 1.0 - abs(norm.z);
  float refl = clamp(tilt * 8.0, 0.0, 1.0);

  // Every number below is DESIGN.md → WATER BACKGROUND, verbatim.
  // sky is Dusk Blue #8FB4E3; causticFloor and sparkle are vec3, as
  // that section asks. The pattern above is the live site's, untouched.
  vec3 baseL    = vec3(0.990, 0.995, 1.000);
  vec3 skyL     = vec3(0.560, 0.706, 0.890);
  vec3 floorL   = vec3(0.935, 0.957, 0.982);
  vec3 sparkleL = vec3(0.050, 0.050, 0.050);

  vec3 baseD    = vec3(0.051, 0.102, 0.200);
  vec3 skyD     = vec3(0.300, 0.450, 0.680);
  vec3 floorD   = vec3(0.680, 0.700, 0.740);
  vec3 sparkleD = vec3(0.240, 0.320, 0.420);

  vec3  base         = mix(baseL,    baseD,    u_dark);
  vec3  sky          = mix(skyL,     skyD,     u_dark);
  vec3  causticFloor = mix(floorL,   floorD,   u_dark);
  vec3  sparkle      = mix(sparkleL, sparkleD, u_dark);
  float skyMix       = mix(0.03,     0.12,     u_dark);

  vec3 col = mix(base, sky, refl * skyMix);
  col *= mix(causticFloor, vec3(1.0), c);
  col += pow(c, 6.0) * sparkle;
  col  = clamp(col, 0.0, 1.0);

  gl_FragColor = vec4(col, 1.0);
}
`;
}

// ─── WebGL helpers ──────────────────────────────────────────────────────────
function makeShader(
  gl: WebGLRenderingContext,
  type: number,
  src: string
): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[WaterBackground] Shader compile error:', gl.getShaderInfoLog(s));
    }
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function makeProgram(
  gl: WebGLRenderingContext,
  vert: WebGLShader,
  frag: WebGLShader
): WebGLProgram | null {
  const p = gl.createProgram();
  if (!p) return null;
  gl.attachShader(p, vert);
  gl.attachShader(p, frag);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[WaterBackground] Program link error:', gl.getProgramInfoLog(p));
    }
    gl.deleteProgram(p);
    return null;
  }
  return p;
}

export type WaterBackgroundProps = {
  /** Desktop mouse-ripple intensity, 0–1. DESIGN.md pins this at 0.72. */
  strength?: number;
  /**
   * true for the single page-level instance on Home, Work and About —
   * position:fixed, covers the viewport, stays put while content
   * scrolls. false scopes it to its own positioned parent.
   */
  fixed?: boolean;
};

export default function WaterBackground({
  strength = 0.72,
  fixed = false,
}: WaterBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const strengthRef = useRef(strength);

  useEffect(() => {
    strengthRef.current = strength;
  }, [strength]);

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    // alpha:true — on shader-compile failure the canvas stays clear and
    // the page's own bg-default shows through, which is exactly the
    // fallback DESIGN.md asks for. powerPreference is left at 'default'
    // on purpose: 'low-power' makes some Android drivers pick a
    // reduced-precision path.
    const ctxOpts: WebGLContextAttributes = {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
    };
    const gl = (canvas.getContext('webgl', ctxOpts) ||
      canvas.getContext('experimental-webgl', ctxOpts)) as WebGLRenderingContext | null;
    if (!gl) return;

    // Quality tier settles once, before any shader compiles, so there is
    // never a mid-session recompile.
    let tierName = detectQualityTier();
    if (isKnownWeakGPU(gl) && tierName !== 'low') tierName = 'low';
    const tier = TIERS[tierName];
    const N = tier.rippleCount;

    const vert = makeShader(gl, gl.VERTEX_SHADER, VERT);
    const frag = makeShader(gl, gl.FRAGMENT_SHADER, buildFragmentShader(tier));
    if (!vert || !frag) return;

    const prog = makeProgram(gl, vert, frag);
    if (!prog) return;
    gl.useProgram(prog);

    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    // Read once, reused every frame — never re-queried in the loop.
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uDark = gl.getUniformLocation(prog, 'u_dark');
    const uRip = gl.getUniformLocation(prog, 'u_rip[0]');
    const uPtr = gl.getUniformLocation(prog, 'u_ptr');
    const uPtrAmt = gl.getUniformLocation(prog, 'u_ptrAmt');

    // One persistent ring buffer; never reallocated per frame or ripple.
    // Pointer state. ptr is where the pool is now, ptrTarget where
    // the cursor is; the gap is closed a fraction each frame, which
    // is what makes the movement smooth instead of jumpy. ptrAmt
    // rises while the cursor moves and fades once it stops.
    const ptr = { x: 0.5, y: 0.5 };
    const ptrTarget = { x: 0.5, y: 0.5 };
    let ptrAmt = 0;
    let lastMoveAt = -99;
    let pointerSeen = false;

    const ripData = new Float32Array(N * 4);
    let ripIdx = 0;
    let elapsed = 0;

    function addRipple(uvX: number, uvY: number, str: number) {
      const s = (ripIdx % N) * 4;
      ripData[s] = uvX;
      ripData[s + 1] = uvY;
      ripData[s + 2] = elapsed;
      ripData[s + 3] = str;
      ripIdx++;
    }

    // ── Resize ──────────────────────────────────────────────────────────
    // DPR is capped per tier — the single biggest lever on mobile GPU
    // load, since fill-rate cost scales with the square of resolution.
    let lastCssW = 0;
    let lastCssH = 0;
    // Android Chrome collapses its address bar *during* a scroll, which
    // keeps changing a fixed canvas's box mid-gesture. Every settled
    // resize reallocates the GL drawing buffer — a real GPU stall that
    // reads as the scroll freezing. A height-only change under one
    // toolbar's worth of pixels is treated as toolbar motion and
    // skipped; a real rotation always changes width too.
    const TOOLBAR_SLOP_PX = 150;
    function resize() {
      if (!gl || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      // ResizeObserver can fire before layout settles on Android (0×0).
      const w = rect.width || canvas.offsetWidth || 0;
      const h = rect.height || canvas.offsetHeight || 0;
      if (!w || !h) return;

      const cssW = fixed ? Math.max(w, window.innerWidth) : w;
      const cssH = fixed ? Math.max(h, window.innerHeight) : h;

      if (fixed && cssW === lastCssW && Math.abs(cssH - lastCssH) < TOOLBAR_SLOP_PX) {
        return;
      }
      lastCssW = cssW;
      lastCssH = cssH;

      const dpr = Math.min(window.devicePixelRatio || 1, tier.dprCap);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    }

    // ── Theme watcher ───────────────────────────────────────────────────
    let isDark = document.documentElement.dataset.theme === 'dark' ? 1 : 0;
    const mo = new MutationObserver(() => {
      isDark = document.documentElement.dataset.theme === 'dark' ? 1 : 0;
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    // ── Mobile autonomous drift ─────────────────────────────────────────
    // Touch devices never fake a mouse ripple on tap. Instead a slow
    // wandering source emits gentle ripples on its own, through the same
    // shader path, so it costs nothing extra on the GPU.
    const isFine = window.matchMedia('(pointer: fine)').matches;
    let driftTimer = 0;
    function scheduleDrift() {
      const delay = 4200 + Math.random() * 3600; // 4.2–7.8s apart
      driftTimer = window.setTimeout(() => {
        const t = elapsed * 0.15;
        const x = 0.3 + 0.4 * (0.5 + 0.5 * Math.sin(t * 0.7 + 1.3));
        const y = 0.3 + 0.4 * (0.5 + 0.5 * Math.cos(t * 0.5 + 0.6));
        addRipple(x, y, 0.16 + Math.random() * 0.08);
        scheduleDrift();
      }, delay);
    }

    // ── Animation loop ──────────────────────────────────────────────────
    let rafId = 0;
    let paused = false;
    let frameNum = 0;
    const t0 = performance.now();

    function loop(nowMs: number) {
      rafId = requestAnimationFrame(loop);
      if (paused || !gl) return;

      elapsed = (nowMs - t0) / 1000;

      // Low tier draws every other frame. elapsed still uses wall-clock
      // time, so the pace stays correct — only the update rate drops.
      frameNum++;
      if (tier.frameSkip && frameNum % (tier.frameSkip + 1) !== 0) return;

      // Ease the pool toward the cursor, then fade it out ~0.35s
      // after the cursor stops so the surface settles.
      ptr.x += (ptrTarget.x - ptr.x) * 0.075;
      ptr.y += (ptrTarget.y - ptr.y) * 0.075;
      const want = pointerSeen && elapsed - lastMoveAt < 0.35 ? 1 : 0;
      ptrAmt += (want - ptrAmt) * (want > ptrAmt ? 0.08 : 0.035);

      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uDark, isDark);
      gl.uniform2f(uPtr, ptr.x, ptr.y);
      gl.uniform1f(uPtrAmt, ptrAmt);
      gl.uniform4fv(uRip, ripData);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    // ── Events ──────────────────────────────────────────────────────────
    function onMouseMove(e: MouseEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
      // Move the pool, do not spawn a ripple. Spawning one per event
      // is what produced the constant rings.
      ptrTarget.x = x / rect.width;
      ptrTarget.y = y / rect.height;
      lastMoveAt = elapsed;
      if (!pointerSeen) {
        pointerSeen = true;
        ptr.x = ptrTarget.x;
        ptr.y = ptrTarget.y;
      }
    }

    function onVisible() {
      paused = document.hidden;
    }

    let resizeTimer = 0;
    function scheduleResize(delay: number) {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, delay);
    }

    // Android Chrome returns stale dimensions for ~150ms after
    // orientationchange, so give it 200ms to settle.
    const onOrient = () => scheduleResize(200);

    const ro = new ResizeObserver(() => scheduleResize(80));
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

  // Reduced motion: no canvas at all. The page's bg-default is already
  // behind everything, which is the fallback DESIGN.md specifies.
  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={fixed ? 'water-bg water-bg--fixed' : 'water-bg'}
    />
  );
}
