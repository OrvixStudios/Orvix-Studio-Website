"use client";

import React, { useEffect, useRef, useState } from "react";

interface HeroSculptureCanvasProps {
  /** Normalized offset for the emblem center: x in [-0.5, 0.5], y in [-0.5, 0.5] */
  offsetX?: number;
  offsetY?: number;
  /** Scale multiplier (e.g. 1.0 default, 0.65 ambient) */
  scale?: number;
  /** Overall opacity (0..1) */
  opacity?: number;
}

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform vec2 uOffset;
  uniform float uScale;
  uniform float uOpacity;
  uniform vec2 uMouse;

  mat2 rot(float a) {
    float s = sin(a);
    float c = cos(a);
    return mat2(c, -s, s, c);
  }

  float sdTorus(vec3 p, vec2 t) {
    vec2 q = vec2(length(p.xy) - t.x, p.z);
    return length(q) - t.y;
  }

  // Sleek, beveled 3D orbital crescent blade oriented perpendicular to the O ring
  float sdPerpSwoosh(
    vec3 p,
    float angleZ,
    float tiltPerp,
    float rollY,
    float arcR,
    float centerShiftX,
    float a0,
    float halfSpan,
    float maxThick
  ) {
    vec3 q = p;
    // Rotate in the O's plane to aim at the desired clock position
    q.xy *= rot(-angleZ);
    // Tilt ~70 deg perpendicular to the O's XY plane
    q.yz *= rot(tiltPerp);
    q.xz *= rot(rollY);
    q.x -= centerShiftX;

    float a = atan(q.y, q.x);
    float da = mod(a - a0 + 3.14159265, 6.2831853) - 3.14159265;
    float ca = clamp(da, -halfSpan, halfSpan);

    vec2 arcPt = arcR * vec2(cos(a0 + ca), sin(a0 + ca));
    float u = ca / halfSpan; // [-1, 1]

    // Sleek asymmetric blade taper: sharp swept needle tips, sculpted mid-crescent
    float taper = pow(clamp(1.0 - u * u, 0.0, 1.0), 0.78);
    float thick = maxThick * (0.02 + 0.98 * taper);

    // Crisp lens/beveled blade cross-section (sleeker and sharper than a round tube)
    float dRadial = length(q.xy - arcPt);
    float dZ = abs(q.z) * 2.15;
    float bladeDist = pow(pow(dRadial, 1.45) + pow(dZ, 1.45), 1.0 / 1.45) - thick;
    return bladeDist * 0.52;
  }

  // Returns vec2(distance, materialId): 0.0 = #0175ED Blue Ring, 1.0 = Silver-White Swooshes
  vec2 mapEmblem(vec3 p) {
    p /= max(uScale, 0.25);

    // Smooth living 3D motion + pointer parallax
    float tiltY = sin(uTime * 0.52) * 0.26 + uMouse.x * 0.34;
    float tiltX = cos(uTime * 0.40) * 0.16 + uMouse.y * 0.24;
    p.xz *= rot(tiltY);
    p.yz *= rot(tiltX);

    // 1. Central Orvix Blue Circle (Ring)
    float dRing = sdTorus(p, vec2(0.45, 0.095));

    // Gentle orbital breathing around the O
    float orbit = sin(uTime * 0.48) * 0.09;

    // 2. Left Swoosh — perpendicular (~71 deg) wrapping left side & slicing across center
    float dS1 = sdPerpSwoosh(
      p,
      2.92 + orbit,
      1.24,
      0.20,
      0.60,
      0.10,
      0.18,
      1.12,
      0.064
    );

    // 3. Top-Right Swoosh — perpendicular (~-69 deg) wrapping upper-right & slicing inward
    float dS2 = sdPerpSwoosh(
      p,
      0.74 - orbit * 0.85,
      -1.20,
      -0.18,
      0.62,
      0.10,
      -0.15,
      1.10,
      0.062
    );

    // 4. Bottom-Right Swoosh — perpendicular (~73 deg) wrapping bottom-right & sweeping up-left
    float dS3 = sdPerpSwoosh(
      p,
      -1.15 + orbit * 1.05,
      1.26,
      0.16,
      0.59,
      0.09,
      0.12,
      1.08,
      0.060
    );

    float dSwooshes = min(dS1, min(dS2, dS3));

    vec2 res = dRing < dSwooshes ? vec2(dRing, 0.0) : vec2(dSwooshes, 1.0);
    res.x *= max(uScale, 0.25);
    return res;
  }

  vec3 calcNormal(vec3 p) {
    vec2 e = vec2(0.0009, 0.0);
    return normalize(vec3(
      mapEmblem(p + e.xyy).x - mapEmblem(p - e.xyy).x,
      mapEmblem(p + e.yxy).x - mapEmblem(p - e.yxy).x,
      mapEmblem(p + e.yyx).x - mapEmblem(p - e.yyx).x
    ));
  }

  vec3 shadeSurface(vec3 p, vec3 ro, float matId) {
    vec3 n = calcNormal(p);
    vec3 v = normalize(ro - p);
    vec3 r = reflect(-v, n);

    vec3 brandBlue = vec3(0.0039, 0.4588, 0.9294);
    vec3 deepShadow = vec3(0.005, 0.024, 0.075);

    // Studio 3-point lighting + crisp softbox reflection band
    vec3 l1 = normalize(vec3(0.75, 1.15, 1.45));
    vec3 l2 = normalize(vec3(-1.15, -0.55, 0.85));
    vec3 l3 = normalize(vec3(0.0, -1.2, 0.5));

    float diff1 = max(dot(n, l1), 0.0);
    float wrap = max(0.0, (dot(n, l1) + 0.42) / 1.42);
    float diff2 = max(dot(n, l2), 0.0);
    float diff3 = max(dot(n, l3), 0.0);

    vec3 h1 = normalize(l1 + v);
    float specSharp = pow(max(dot(n, h1), 0.0), 86.0);
    float specBroad = pow(max(dot(n, h1), 0.0), 18.0);
    vec3 h2 = normalize(l2 + v);
    float spec2 = pow(max(dot(n, h2), 0.0), 28.0);

    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.8);
    // Studio horizon reflection band for luxury HD sheen
    float envStrip = smoothstep(0.08, 0.42, r.y) * (1.0 - smoothstep(0.42, 0.78, r.y));

    vec3 surface;
    if (matId < 0.5) {
      // Material 0: Anodized Sapphire Glass #0175ED Ring
      surface = deepShadow
        + brandBlue * (wrap * 0.92 + diff2 * 0.34 + diff3 * 0.16)
        + brandBlue * fresnel * 1.55
        + mix(brandBlue, vec3(1.0), 0.55) * (specBroad * 0.32 + envStrip * 0.35)
        + mix(brandBlue, vec3(1.0), 0.82) * specSharp * 1.15
        + brandBlue * spec2 * 0.6;
    } else {
      // Material 1: Liquid Titanium / Chrome Swooshes with #0175ED Rim Reflections
      vec3 silverBase = vec3(0.88, 0.93, 1.0);
      surface = vec3(0.07, 0.12, 0.22)
        + silverBase * (wrap * 0.82 + diff2 * 0.26 + diff3 * 0.12)
        + brandBlue * fresnel * 1.25
        + mix(silverBase, vec3(1.0), 0.7) * (specBroad * 0.28 + envStrip * 0.45)
        + vec3(1.0) * specSharp * 1.25
        + brandBlue * spec2 * 0.55;
    }

    float ao = clamp(0.54 + 0.46 * diff1 + 0.22 * fresnel, 0.0, 1.18);
    return surface * ao;
  }

  void main() {
    float minRes = min(uResolution.x, uResolution.y);
    vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / minRes;
    vec2 shiftedUv = uv - uOffset;

    vec3 brandBlue = vec3(0.0039, 0.4588, 0.9294);
    float glowDist = length(shiftedUv);
    vec3 bgGlow = brandBlue * exp(-glowDist * 2.55) * 0.26 * uOpacity;

    vec3 ro = vec3(0.0, 0.0, 2.9);
    vec3 rd = normalize(vec3(shiftedUv, -1.78));

    float t = 0.0;
    float hit = 0.0;
    float matId = 0.0;

    // Track closest SDF pass for sub-pixel silhouette anti-aliasing
    float minD = 1e5;
    float minT = 0.0;
    float minMat = 0.0;

    // Fast analytical ray-sphere bounding check to skip empty background pixels
    float boundR = 1.05 * max(uScale, 0.25);
    float b = dot(ro, rd);
    float c = dot(ro, ro) - boundR * boundR;
    float disc = b * b - c;

    if (disc > 0.0) {
      float sqrtDisc = sqrt(disc);
      t = max(0.0, -b - sqrtDisc);
      float tMax = -b + sqrtDisc;

      for (int i = 0; i < 48; i++) {
        vec3 p = ro + rd * t;
        vec2 res = mapEmblem(p);
        if (res.x < minD) {
          minD = res.x;
          minT = t;
          minMat = res.y;
        }
        if (res.x < 0.001) {
          hit = 1.0;
          matId = res.y;
          break;
        }
        if (t > tMax) break;
        t += res.x;
      }
    }

    vec3 col = bgGlow;
    float alpha = clamp(length(bgGlow) * 1.4, 0.0, 0.48);

    // Pixel footprint in world space at emblem depth for razor-sharp edge AA
    float pxWorld = (1.6 / minRes) * (2.9 / 1.78);

    if (hit > 0.5) {
      vec3 p = ro + rd * t;
      vec3 surface = shadeSurface(p, ro, matId);
      col = surface * uOpacity + bgGlow * 0.22;
      alpha = uOpacity;
    } else if (minD < pxWorld * 1.65) {
      float edgeCov = 1.0 - smoothstep(0.0, pxWorld * 1.65, minD);
      vec3 pEdge = ro + rd * minT;
      vec3 edgeCol = shadeSurface(pEdge, ro, minMat) * uOpacity + bgGlow * 0.22;
      col = mix(bgGlow, edgeCol, edgeCov);
      alpha = mix(alpha, uOpacity, edgeCov);
    }

    gl_FragColor = vec4(col, alpha);
  }
`;

export default function HeroSculptureCanvas({
  offsetX = 0,
  offsetY = 0,
  scale = 1,
  opacity = 1,
}: HeroSculptureCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isReady, setIsReady] = useState(false);
  const targetRef = useRef({ offsetX, offsetY, scale, opacity });
  const currentRef = useRef({ offsetX, offsetY, scale, opacity });
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    targetRef.current = { offsetX, offsetY, scale, opacity };
  }, [offsetX, offsetY, scale, opacity]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean };
    }).connection;
    const isSmallScreen = window.matchMedia("(max-width: 767px)").matches;
    const isLowPowerDevice =
      (navigator.hardwareConcurrency || 8) <= 4 ||
      ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;

    if (mediaQuery.matches || connection?.saveData || isSmallScreen || isLowPowerDevice) {
      return;
    }

    let idleId: number | undefined;
    const enableCanvas = () => setIsReady(true);
    const supportsIdleCallback = typeof window.requestIdleCallback === "function";
    if (supportsIdleCallback) {
      idleId = window.requestIdleCallback(enableCanvas, { timeout: 1200 });
    } else {
      idleId = window.setTimeout(enableCanvas, 700);
    }

    return () => {
      if (supportsIdleCallback && idleId !== undefined) {
        window.cancelIdleCallback(idleId);
      } else if (idleId !== undefined) {
        window.clearTimeout(idleId);
      }
    };
  }, []);

  useEffect(() => {
    if (!isReady) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let rect = canvas.getBoundingClientRect();

    const handlePointerMove = (e: PointerEvent) => {
      if (!rect.width || !rect.height) return;
      mouseRef.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseRef.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    canvas.addEventListener("pointermove", handlePointerMove, { passive: true });

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    if (!gl) {
      return () => canvas.removeEventListener("pointermove", handlePointerMove);
    }

    const compileShader = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      return () => canvas.removeEventListener("pointermove", handlePointerMove);
    }

    const program = gl.createProgram();
    if (!program) {
      return () => canvas.removeEventListener("pointermove", handlePointerMove);
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      return () => canvas.removeEventListener("pointermove", handlePointerMove);
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, "uResolution");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uOffset = gl.getUniformLocation(program, "uOffset");
    const uScale = gl.getUniformLocation(program, "uScale");
    const uOpacity = gl.getUniformLocation(program, "uOpacity");
    const uMouse = gl.getUniformLocation(program, "uMouse");

    const resize = () => {
      rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId = 0;
    let isVisible = true;
    const start = performance.now();
    let lastFrameTime = 0;

    const render = (now: number) => {
      if (!isVisible || document.hidden) {
        frameId = 0;
        return;
      }

      // Keep the decorative shader smooth while reducing GPU work from 60 to 30 FPS.
      if (now - lastFrameTime < 1000 / 30) {
        frameId = window.requestAnimationFrame(render);
        return;
      }
      lastFrameTime = now;

      const elapsed = prefersReducedMotion ? 0 : (now - start) * 0.001;
      const cur = currentRef.current;
      const tgt = targetRef.current;

      cur.offsetX += (tgt.offsetX - cur.offsetX) * 0.075;
      cur.offsetY += (tgt.offsetY - cur.offsetY) * 0.075;
      cur.scale += (tgt.scale - cur.scale) * 0.075;
      cur.opacity += (tgt.opacity - cur.opacity) * 0.09;

      mouseRef.current.x += (mouseRef.current.tx - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (mouseRef.current.ty - mouseRef.current.y) * 0.06;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uOffset, cur.offsetX, cur.offsetY);
      gl.uniform1f(uScale, cur.scale);
      gl.uniform1f(uOpacity, cur.opacity);
      gl.uniform2f(uMouse, mouseRef.current.x, mouseRef.current.y);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      frameId = window.requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (!frameId && isVisible && !document.hidden) {
        frameId = window.requestAnimationFrame(render);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(canvas);

    const handleVisibility = () => {
      if (!document.hidden) startLoop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    startLoop();

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      canvas.removeEventListener("pointermove", handlePointerMove);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, [isReady]);

  if (!isReady) {
    return (
      <div
        aria-hidden="true"
        className="mobile-hero-art pointer-events-none absolute inset-0 bg-[url('/images/mobile-hero-mark.webp')] bg-center bg-[length:9rem_auto] bg-no-repeat opacity-80 sm:bg-[length:11rem_auto]"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="mobile-hero-art pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
