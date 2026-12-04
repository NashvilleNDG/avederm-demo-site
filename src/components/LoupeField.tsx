"use client";

import { useEffect, useRef } from "react";

/*
 * The hero instrument: a generative "skin topography" rendered in one WebGL2
 * fragment shader. Outside the lens the field is drawn as faint dermatoglyphic
 * contour lines; inside it is magnified and shown in cross-polarized
 * "fluorescence", revealing a pigment-network layer that is otherwise invisible.
 */

const VERT = `#version 300 es
in vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 R;      // resolution (device px)
uniform float T;     // time (s)
uniform vec3 L;      // lens center x,y (device px, GL origin) + radius
uniform float M;     // magnification
uniform float S;     // device px per world unit

float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float n(vec2 p){
  vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(h(i), h(i+vec2(1,0)), u.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), u.x), u.y);
}
float fbm(vec2 p){
  float a = 0.5, s = 0.0;
  for(int i=0;i<4;i++){ s += a*n(p); p = p*2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return s;
}
float field(vec2 w){
  vec2 q = vec2(fbm(w*0.6 + T*0.012), fbm(w*0.6 + vec2(5.2,1.3) - T*0.01));
  return fbm(w*0.35 + 1.5*q);
}
// voronoi: x = distance to nearest seed, y = distance to cell edge (F2-F1)
vec2 vor(vec2 p){
  vec2 i = floor(p), f = fract(p); float d1 = 8.0, d2 = 8.0;
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){
    vec2 g = vec2(x,y);
    vec2 r = g + 0.15 + 0.7*vec2(h(i+g), h(i+g+17.13)) - f;
    float d = dot(r,r);
    if(d < d1){ d2 = d1; d1 = d; } else if(d < d2){ d2 = d; }
  }
  return vec2(sqrt(d1), sqrt(d2)-sqrt(d1));
}
float contour(float v, float N, float th){
  float x = v*N; float w = fwidth(x);
  float d = 0.5 - abs(fract(x) - 0.5);
  return 1.0 - smoothstep(w*0.5*th, w*(0.5*th + 1.0), d);
}

void main(){
  vec2 fc = gl_FragCoord.xy;
  vec2 w = (fc - 0.5*R)/S;
  float lr = L.z;
  float dl = length(fc - L.xy);

  vec3 ink = vec3(0.043, 0.047, 0.059);
  float v = field(w);
  float lines = contour(v, 46.0, 0.9);
  vec2 pv = vor(w*14.0);
  vec2 uv = fc/R;
  float pore = 1.0 - smoothstep(0.03, 0.08, pv.x);
  float vig = smoothstep(1.15, 0.25, length((uv-0.5)*vec2(R.x/R.y, 1.0))*0.9);
  // quieter behind the copy (left, bottom), livelier where the lens rests
  float calm = (0.42 + 0.58*smoothstep(0.05, 0.62, uv.x)) * (0.55 + 0.45*smoothstep(0.0, 0.4, uv.y));
  vec3 col = ink + vec3(0.56, 0.58, 0.64)*lines*0.22*calm*(0.4+0.6*vig) + vec3(0.7)*pore*0.035*calm;

  if(dl < lr + 3.0){
    float k = clamp(dl/lr, 0.0, 1.0);
    vec2 d = fc - L.xy;
    vec2 wm = (L.xy - 0.5*R)/S + d/(S*M) * (1.0 - 0.22*k*k);
    float vm = field(wm);
    float lmc = contour(vm, 46.0, 1.8);   // the ridges you saw outside, now magnified
    float lmf = contour(vm, 138.0, 1.0);  // finer ridges only visible under the lens
    vec2 pn = vor(wm*14.0 + 0.22*vec2(n(wm*26.0), n(wm*26.0 + 7.3)));  // organic, reticular network
    float les = smoothstep(0.40, 0.66, fbm(wm*0.7 + vec2(3.1, 7.7)));
    float net = (1.0 - smoothstep(0.0, 0.05, pn.y)) * (0.16 + 0.84*les);
    float glob = (1.0 - smoothstep(0.05, 0.11, pn.x)) * smoothstep(0.55, 0.9, les + 0.25*n(wm*3.0));
    float shimmer = 0.82 + 0.18*sin(T*1.3 + vm*24.0);

    vec3 inside = vec3(0.05, 0.045, 0.11) + vec3(0.08, 0.06, 0.18)*(1.0-k);
    inside += vec3(0.61, 0.55, 1.0)*(lmc*0.62 + lmf*0.2);
    inside += vec3(0.84, 1.0, 0.25)*net*0.72*shimmer;
    inside += vec3(1.0, 0.48, 0.35)*glob*0.85;
    inside *= 1.0 - 0.55*smoothstep(0.6, 1.0, k);

    float a = 1.0 - smoothstep(lr - 1.5, lr + 0.5, dl);
    col = mix(col, inside, a);
    float ring = smoothstep(lr - 2.5, lr - 0.5, dl) - smoothstep(lr + 0.5, lr + 2.5, dl);
    col += vec3(0.61, 0.55, 1.0)*ring*0.9;
  }
  // subtle film grain so dark gradients never band
  col += (h(fc + fract(T)*91.0) - 0.5)*0.012;
  o = vec4(col, 1.0);
}`;

type Props = { lensRadius?: number };

export default function LoupeField({ lensRadius = 132 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const readXRef = useRef<HTMLSpanElement>(null);
  const readYRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const host = canvas.parentElement!;
    let dispose = () => {};
    let cancelled = false;

    // The instrument boots after the page is loaded and idle, so it never competes with first paint.
    const boot = () => {
    if (cancelled) return;
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
    if (!gl) {
      host.dataset.gl = "off";
      return;
    }
    // Software-rendered GL (no GPU) can't hold 60fps: draw on demand at low resolution instead.
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
    const lowPower = /swiftshader|llvmpipe|software|basic render/i.test(renderer);

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      host.dataset.gl = "off";
      return;
    }
    host.dataset.gl = "on";
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, "R");
    const uT = gl.getUniformLocation(prog, "T");
    const uL = gl.getUniformLocation(prog, "L");
    const uM = gl.getUniformLocation(prog, "M");
    const uS = gl.getUniformLocation(prog, "S");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");

    let W = 0, H = 0, dpr = 1, radius = lensRadius;
    // pixel budget: capped for large / high-DPR screens, and lowered adaptively if frames run slow
    let budget = lowPower ? 0.25e6 : coarse.matches ? 1.1e6 : 2.0e6;
    const resize = () => {
      const r = host.getBoundingClientRect();
      W = r.width;
      H = r.height;
      const maxPx = budget;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75, Math.sqrt(maxPx / Math.max(1, W * H)));
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      radius = W < 640 ? Math.round(lensRadius * 0.72) : lensRadius;
      if (reticleRef.current) reticleRef.current.style.setProperty("--d", `${radius * 2}px`);
      gl.viewport(0, 0, canvas.width, canvas.height);
      needsFrame = true;
    };

    // lens state in CSS px, relative to host
    const pos = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let lastInput = -1e9;
    let needsFrame = true;
    const home = () => ({ x: W * (W < 640 ? 0.62 : 0.7), y: H * (W < 640 ? 0.34 : 0.46) });

    const onPointer = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) return;
      // on touch, only follow drags that start on the field (not on links/text scrolling)
      target.x = x;
      target.y = y;
      lastInput = performance.now();
      needsFrame = true;
    };

    resize();
    Object.assign(pos, home());
    Object.assign(target, pos);

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) loop(performance.now());
    });
    io.observe(host);

    let raf = 0;
    let last = performance.now();
    const t0 = last;
    let frame = 0;
    let slow = 0;
    const loop = (now: number) => {
      cancelAnimationFrame(raf);
      if (!visible || document.hidden) return;
      const raw = (now - last) / 1000;
      const dt = Math.min(0.05, raw);
      last = now;
      const still = reduce.matches || lowPower;
      // adaptive quality: sustained frames slower than ~40fps shrink the render buffer
      if (!still && raw > 0 && raw < 0.5) {
        slow = raw > 0.025 ? slow + 1 : Math.max(0, slow - 1);
        if (slow > 24 && budget > 0.35e6) {
          budget *= 0.6;
          slow = 0;
          resize();
        }
      }
      const t = still ? 12.0 : (now - t0) / 1000;

      // idle: let the lens wander on a slow Lissajous path, as if someone were examining
      if (!still && now - lastInput > 2600) {
        const h = home();
        const s = (now - t0) / 1000;
        target.x = h.x + Math.sin(s * 0.23) * W * (W < 640 ? 0.22 : 0.16);
        target.y = h.y + Math.sin(s * 0.31 + 1.2) * H * 0.14;
      }
      const k = 1 - Math.exp(-dt * (now - lastInput < 2600 ? 14 : 3));
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;

      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, t);
      gl.uniform3f(uL, pos.x * dpr, (H - pos.y) * dpr, radius * dpr);
      gl.uniform1f(uM, 4.0);
      gl.uniform1f(uS, Math.max(W, H) * 0.16 * dpr);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (reticleRef.current) reticleRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (++frame % 4 === 0) {
        if (readXRef.current) readXRef.current.textContent = (pos.x / Math.max(1, W)).toFixed(3);
        if (readYRef.current) readYRef.current.textContent = (pos.y / Math.max(1, H)).toFixed(3);
      }
      needsFrame = false;
      // with reduced motion, only draw when the user moves the lens
      if (still) {
        const moving = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.3;
        if (moving || needsFrame) raf = requestAnimationFrame(loop);
        else raf = 0;
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", kick, { passive: true });
    const onVis = () => !document.hidden && loop(performance.now());
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(loop);

    dispose = () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("pointermove", kick);
      document.removeEventListener("visibilitychange", onVis);
    };
    };

    let idle = 0;
    const schedule = () => {
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300));
      idle = ric(boot, { timeout: 1800 }) as number;
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      window.cancelIdleCallback?.(idle);
      dispose();
    };
  }, [lensRadius]);

  return (
    <>
      <canvas ref={canvasRef} className="field-canvas" aria-hidden="true" />
      <div ref={reticleRef} className="reticle" aria-hidden="true">
        <svg viewBox="-100 -100 200 200">
          {Array.from({ length: 72 }, (_, i) => {
            const a = (i / 72) * Math.PI * 2;
            const long = i % 6 === 0;
            const r1 = 100, r2 = long ? 91 : 95.5;
            return (
              <line
                key={i}
                x1={(Math.cos(a) * r1).toFixed(2)}
                y1={(Math.sin(a) * r1).toFixed(2)}
                x2={(Math.cos(a) * r2).toFixed(2)}
                y2={(Math.sin(a) * r2).toFixed(2)}
              />
            );
          })}
          <line x1="-6" y1="0" x2="6" y2="0" />
          <line x1="0" y1="-6" x2="0" y2="6" />
        </svg>
        <span className="reticle-tag reticle-tag--a">MAG 4.0×</span>
        <span className="reticle-tag reticle-tag--b">
          X <span ref={readXRef}>0.000</span> · Y <span ref={readYRef}>0.000</span>
        </span>
        <span className="reticle-scale">
          <i />CROSS-POL
        </span>
      </div>
    </>
  );
}
