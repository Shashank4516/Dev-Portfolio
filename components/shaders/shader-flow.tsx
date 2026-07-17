"use client";

import { Mesh, Program, Renderer, Transform, Triangle } from "ogl";
import { useEffect, useRef, type ReactNode } from "react";

export type ShaderFlowProps = {
  className?: string;
  flowSpeed?: [number, number];
  iterations?: number;
  scale?: number;
  brightness?: number;
  colorLowA?: [number, number, number];
  colorHighA?: [number, number, number];
  fadeRx?: number;
  fadeRy?: number;
  fadeCx?: number;
  fadeCy?: number;
};

const VS = `attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}`;

const FS = `precision highp float;
uniform vec2 uR;
uniform float uT;
uniform vec2 uV;
uniform float uS;
uniform float uTw;
uniform float uDe;
uniform float uMs;
uniform float uB;
uniform int uIt;
uniform vec3 uColorLow;
uniform vec3 uColorHigh;
uniform vec3 uBgColor;
uniform vec4 uFadeShape;

float h(vec2 p){
  return sin(p.x+sin(p.y+uT*uV.x))*sin(p.y*p.x*0.1+uT*uV.y);
}

float fadeAlpha(float d){
  float t=clamp(1.0-d,0.0,1.0);
  return t*t*(3.0-2.0*t);
}

void main(){
  vec2 frag=gl_FragCoord.xy/uR;
  vec2 p=frag-0.5;
  p.x*=uR.x/uR.y;
  p*=uS;

  float ms=uT*uMs*0.1;
  vec2 d=vec2(sin(ms),cos(ms))*0.1;
  float kt=uTw*0.01;
  float kd=1.0/uDe;

  vec2 e=vec2(0.05,0.);
  vec2 r=vec2(0.);
  for(int i=0;i<24;i++){
    if(i>=uIt)break;
    float a=h(p);
    float b=h(p+e.xy);
    float c=h(p+e.yx);
    vec2 q=vec2(b-a,c-a)*20.;
    p+=vec2(-q.y,q.x)*kt+q*kd+d;
    r=q;
  }

  float t=clamp(length(r)*0.5,0.0,1.0);
  float colorMix=smoothstep(0.05,0.78,t);
  vec3 col=mix(uColorLow,uColorHigh,colorMix);
  // Soft periwinkle accent in the midtones.
  vec3 blue=vec3(0.48,0.58,0.86);
  col=mix(col,blue,smoothstep(0.12,0.42,t)*(1.0-smoothstep(0.42,0.72,t))*0.28);
  // Soft champagne-gold kiss on the brighter ridges (not orange, not pure yellow).
  vec3 champagne=vec3(0.96,0.90,0.78);
  col=mix(col,champagne,smoothstep(0.55,0.88,t)*0.22);
  // Soft rose-cream peaks keep highlights warm.
  vec3 highlight=vec3(0.98,0.92,0.90);
  col=mix(col,highlight,smoothstep(0.72,0.98,t)*0.45);
  col*=uB;
  col=clamp(col,0.0,1.0);

  vec2 ndc=vec2(frag.x,1.0-frag.y);
  float aspect=uR.x/uR.y;
  float dx=((ndc.x-uFadeShape.x)*aspect)/uFadeShape.z;
  float dy=(ndc.y-uFadeShape.y)/uFadeShape.w;
  float fa=fadeAlpha(sqrt(dx*dx+dy*dy));

  vec3 outColor=mix(uBgColor,col,fa);
  gl_FragColor=vec4(outColor,1.0);
}`;

const D = {
  flowSpeed: [0.1, 0.2] as [number, number],
  iterations: 14,
  scale: 6,
  brightness: 1,
  colorLowA: [0.36, 0.34, 0.62] as [number, number, number],
  colorHighA: [0.90, 0.68, 0.62] as [number, number, number],
  fadeRx: 1.4,
  fadeRy: 0.6,
  fadeCx: 0.5,
  fadeCy: 0.0,
};

function parseColor(input: string): [number, number, number] | null {
  const s = input.trim();
  if (s.startsWith("#")) {
    let hex = s.slice(1);
    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((c) => c + c)
        .join("");
    }
    if (hex.length !== 6) return null;
    const n = parseInt(hex, 16);
    if (Number.isNaN(n)) return null;
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  const m = s.match(/(\d+(?:\.\d+)?)/g);
  if (!m || m.length < 3) return null;
  return [Number(m[0]) / 255, Number(m[1]) / 255, Number(m[2]) / 255];
}

function readBgColor(el: HTMLElement): [number, number, number] {
  const styles = getComputedStyle(el);
  const varVal = styles.getPropertyValue("--background").trim();
  const parsed = varVal ? parseColor(varVal) : null;
  if (parsed) return parsed;
  const probe = document.createElement("div");
  probe.style.cssText =
    "position:absolute;width:0;height:0;background:var(--background);";
  el.appendChild(probe);
  const raw = getComputedStyle(probe).backgroundColor;
  el.removeChild(probe);
  return parseColor(raw) ?? [1, 1, 1];
}

export function ShaderFlow(props: ShaderFlowProps): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null);
  const pr = useRef(props);

  useEffect(() => {
    pr.current = props;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const r = new Renderer({
      dpr: Math.min(window.devicePixelRatio || 1, 1),
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    const gl = r.gl;
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";
    el.appendChild(gl.canvas);

    const geo = new Triangle(gl);
    const p = new Program(gl, {
      vertex: VS,
      fragment: FS,
      uniforms: {
        uT: { value: 0 },
        uR: { value: [1, 1] },
        uV: { value: [...D.flowSpeed] },
        uS: { value: D.scale },
        uTw: { value: 50 },
        uDe: { value: 200 },
        uMs: { value: 2.5 },
        uB: { value: D.brightness },
        uIt: { value: D.iterations },
        uColorLow: { value: [...D.colorLowA] },
        uColorHigh: { value: [...D.colorHighA] },
        uBgColor: { value: readBgColor(document.documentElement) },
        uFadeShape: {
          value: [D.fadeCx, D.fadeCy, D.fadeRx, D.fadeRy],
        },
      },
    });

    if (!p.uniformLocations) {
      console.error("Shader link failed", {
        v: gl.getShaderInfoLog(p.vertexShader),
        f: gl.getShaderInfoLog(p.fragmentShader),
      });
      return;
    }

    const mesh = new Mesh(gl, { geometry: geo, program: p });
    const scene = new Transform();
    mesh.setParent(scene);

    const onResize = (): void => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      r.setSize(w, h);
      p.uniforms.uR.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
    };

    onResize();
    const ro = new ResizeObserver(onResize);
    ro.observe(el);

    let raf = 0;
    let visible = true;
    let onScreen = true;
    const t0 = performance.now();

    const onVisibility = (): void => {
      visible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVisibility);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) onScreen = e.isIntersecting;
      },
      { rootMargin: "100px" }
    );
    io.observe(el);

    const syncBg = (): void => {
      p.uniforms.uBgColor.value = readBgColor(document.documentElement);
    };
    const themeObserver = new MutationObserver(syncBg);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"],
    });
    syncBg();

    const sync = (): void => {
      const c = pr.current;
      p.uniforms.uV.value = [...(c.flowSpeed ?? D.flowSpeed)];
      p.uniforms.uS.value = c.scale ?? D.scale;
      p.uniforms.uB.value = c.brightness ?? D.brightness;
      p.uniforms.uIt.value = c.iterations ?? D.iterations;
      p.uniforms.uColorLow.value = [...(c.colorLowA ?? D.colorLowA)];
      p.uniforms.uColorHigh.value = [...(c.colorHighA ?? D.colorHighA)];
      p.uniforms.uFadeShape.value = [
        c.fadeCx ?? D.fadeCx,
        c.fadeCy ?? D.fadeCy,
        c.fadeRx ?? D.fadeRx,
        c.fadeRy ?? D.fadeRy,
      ];
    };

    const tick = (): void => {
      if (visible && onScreen) {
        p.uniforms.uT.value = (performance.now() - t0) / 1000;
        sync();
        r.render({ scene });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (gl.canvas.parentElement === el) el.removeChild(gl.canvas);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={props.className ?? "absolute inset-0 h-full w-full grayscale"}
    />
  );
}
