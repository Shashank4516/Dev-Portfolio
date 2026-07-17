"use client";

import { Mesh, Program, Renderer, Transform, Triangle } from "ogl";
import { useEffect, useRef, type ReactNode } from "react";

export type AuroraCurtainProps = {
  className?: string;
  /** Overall animation speed */
  speed?: number;
  /** Softness / blur of folds (higher = softer) */
  softness?: number;
  /** How far down the light reaches (0–1) */
  falloff?: number;
  /** Intensity of the glow */
  intensity?: number;
};

const VS = `attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}`;

const FS = `precision highp float;
uniform vec2 uR;
uniform float uT;
uniform float uSpeed;
uniform float uSoft;
uniform float uFalloff;
uniform float uIntensity;
uniform vec3 uBg;

float ribbon(float x,float center,float width){
  float d=(x-center)/width;
  return exp(-d*d);
}

void main(){
  // Screen-space UV with zero at the visual top.
  vec2 uv=vec2(gl_FragCoord.x/uR.x,1.0-gl_FragCoord.y/uR.y);
  float t=uT*uSpeed;
  float y=uv.y;

  // Broad, gently curved folds. Their centers drift more near the top,
  // while the lower ends stay calm and dissolve into the background.
  float breathe=sin(t*0.16)*0.014;
  float curve=sin(y*3.2+t*0.11)*0.035;
  float x=uv.x+curve+breathe;

  float p1=ribbon(x,0.00+y*0.17,0.19);
  float b1=ribbon(x,0.19+y*0.08+sin(t*0.13)*0.015,0.17);
  float p2=ribbon(x,0.40-y*0.07+sin(t*0.10+1.2)*0.018,0.15);
  float b2=ribbon(x,0.61+y*0.14,0.20);
  float p3=ribbon(x,0.83-y*0.10+sin(t*0.12+2.4)*0.014,0.14);
  float b3=ribbon(x,1.04-y*0.04,0.18);

  // Wide under-light keeps the upper edge fully pastel instead of striped.
  float wash=0.66+0.18*sin((x+y*0.20)*7.0+t*0.035);
  float folds=clamp(max(max(p1,p2),p3)*0.55+
                    max(max(b1,b2),b3)*0.35+
                    wash*0.42,0.0,1.0);
  folds=mix(folds,smoothstep(0.0,1.0,folds),uSoft*0.35);

  vec3 lavender=vec3(0.50,0.55,0.86);
  vec3 periwinkle=vec3(0.60,0.66,0.94);
  vec3 pink=vec3(0.96,0.72,0.80);
  vec3 peach=vec3(1.00,0.86,0.81);
  vec3 shadow=vec3(0.13,0.14,0.24);

  float pinkField=clamp(p1+p2+p3,0.0,1.0);
  float blueField=clamp(b1+b2+b3,0.0,1.0);
  vec3 col=mix(lavender,pink,pinkField*0.82);
  col=mix(col,periwinkle,blueField*0.58);
  col=mix(col,peach,pow(pinkField,2.2)*0.34);

  // Slightly darker valleys create depth without introducing sharp bands.
  col=mix(shadow,col,0.58+folds*0.42);
  col*=uIntensity;

  // Match the reference: bright through the top third, a long soft dissolve,
  // and an uninterrupted page-background region below.
  float reach=mix(0.38,0.64,clamp(uFalloff,0.0,1.0));
  float mask=1.0-smoothstep(0.08,reach,y);
  mask=pow(mask,1.18);
  float haze=1.0-smoothstep(0.0,reach+0.08,y);
  float alpha=clamp(mask*(0.78+folds*0.22)+haze*0.08,0.0,1.0);

  vec3 outColor=mix(uBg,col,alpha);
  gl_FragColor=vec4(outColor,1.0);
}`;

const D = {
  speed: 1,
  softness: 0.65,
  falloff: 0.52,
  intensity: 1.15,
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
  return parseColor(raw) ?? [0.04, 0.04, 0.04];
}

export function AuroraCurtain(props: AuroraCurtainProps): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null);
  const pr = useRef(props);

  useEffect(() => {
    pr.current = props;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const r = new Renderer({
      dpr: Math.min(window.devicePixelRatio || 1, 1.25),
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
        uSpeed: { value: reduced ? 0 : D.speed },
        uSoft: { value: D.softness },
        uFalloff: { value: D.falloff },
        uIntensity: { value: D.intensity },
        uBg: { value: readBgColor(document.documentElement) },
      },
    });

    if (!p.uniformLocations) {
      console.error("AuroraCurtain shader link failed", {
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
      p.uniforms.uBg.value = readBgColor(document.documentElement);
    };
    const themeObserver = new MutationObserver(syncBg);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"],
    });
    syncBg();

    const sync = (): void => {
      const c = pr.current;
      p.uniforms.uSpeed.value = reduced ? 0 : (c.speed ?? D.speed);
      p.uniforms.uSoft.value = c.softness ?? D.softness;
      p.uniforms.uFalloff.value = c.falloff ?? D.falloff;
      p.uniforms.uIntensity.value = c.intensity ?? D.intensity;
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
      className={props.className ?? "absolute inset-0 h-full w-full"}
    />
  );
}
