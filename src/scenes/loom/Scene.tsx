'use client';

import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import {
  CatmullRomCurve3,
  Color,
  DataTexture,
  type Group,
  NearestFilter,
  RGBAFormat,
  ShaderMaterial,
  TubeGeometry,
  Vector3,
} from 'three';
import { techBand } from '@/src/components/Loom/weave';
import { noise, thread, zariSilk } from '@/src/shaders/common/chunks';
import { colors } from '@/src/styles/tokens';
import { canvasState } from '@/src/canvas/state';

/** Where the loom close-up lives in world space, apart from the saree. */
export const LOOM_Y = 20;
const COLS = 138;
const ROWS = 9;
const CELL = 0.11;
const PLANE_W = 20;
const PLANE_H = 7;

const vertex = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorld;
void main() {
  vUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

/**
 * The weave shader at macro scale: open warp above the fell line, woven silk
 * below it, and the tech border's gold floats appearing row by row as the
 * fell line climbs (uWoven).
 */
const weaveFragment = /* glsl */ `
uniform sampler2D uFloats;
uniform float uWoven;
uniform float uOpacity;
uniform vec3 uSilkA;
uniform vec3 uSilkB;
uniform vec3 uWarp;
uniform vec3 uGoldDeep;
uniform vec3 uGold;
uniform vec3 uGoldHi;
uniform vec3 uLight;
uniform vec2 uSize;
varying vec2 vUv;
varying vec3 vWorld;
${noise}
${thread}
${zariSilk}

void main() {
  vec2 p = (vUv - 0.5) * uSize;
  vec3 N = vec3(0.0, 0.0, 1.0);
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uLight);
  vec2 bandMin = vec2(-${((COLS * CELL) / 2).toFixed(3)}, -${((ROWS * CELL) / 2).toFixed(3)});
  vec2 cell = (p - bandMin) / ${CELL.toFixed(3)};
  float threads = ${(4 / CELL).toFixed(3)};
  // The fell line rises from below the band to above it.
  float fell = bandMin.y - 0.6 + uWoven * (${(ROWS * CELL).toFixed(3)} + 1.2);
  float woven = step(p.y, fell);

  // Open warp: separated ivory threads over the dark ground.
  float wf = fract(p.x * threads);
  float warpProf = threadProfile(wf);
  float gap = smoothstep(0.0, 0.18, wf) * smoothstep(1.0, 0.82, wf);
  vec3 H = normalize(L + V);
  vec3 warp = uWarp * (0.2 + 0.4 * warpProf) * gap + kajiyaKay(vec3(0.0, 1.0, 0.0), H, 40.0) * 0.12 * gap;
  warp *= 0.55 + 0.45 * smoothstep(fell + 3.0, fell, p.y);

  vec3 cloth = silkColour(p, threads, N, V, L, uSilkA, uSilkB);
  float inBand = step(0.0, cell.x) * step(cell.x, ${COLS.toFixed(1)}) * step(0.0, cell.y) * step(cell.y, ${ROWS.toFixed(1)});
  float gold = inBand * texture2D(uFloats, vec2(cell.x / ${COLS.toFixed(1)}, cell.y / ${ROWS.toFixed(1)})).r;
  // Zari stripes above and below the band, as in the drawing.
  float stripe = step(abs(p.y - (bandMin.y - 0.12)), 0.02) + step(abs(p.y - (-bandMin.y + 0.12)), 0.02);
  vec3 zari = zariColour(p, threads * 0.25, N, V, L, uGoldDeep, uGold, uGoldHi);
  cloth = mix(cloth, zari, clamp(gold + stripe, 0.0, 1.0));
  // The newest weft glints at the fell line.
  float fellGlow = exp(-pow((p.y - fell) * 14.0, 2.0));
  vec3 col = mix(warp, cloth, woven) + uGoldHi * fellGlow * 0.35;
  float edge = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x) * smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
  gl_FragColor = vec4(col, uOpacity * edge);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/** threadPull: a gold thread drawn along a spline by uDraw. */
const pullFragment = /* glsl */ `
uniform float uDraw;
uniform float uOpacity;
uniform vec3 uGold;
uniform vec3 uGoldHi;
varying vec2 vUv;
varying vec3 vWorld;
void main() {
  if (vUv.x > uDraw) discard;
  float across = abs(vUv.y - 0.5) * 2.0;
  float twist = fract(vUv.x * 260.0 + vUv.y * 2.0);
  vec3 col = mix(uGold, uGoldHi, pow(1.0 - across, 3.0) * (0.6 + 0.4 * twist));
  float tip = smoothstep(uDraw, uDraw - 0.02, vUv.x);
  gl_FragColor = vec4(col, uOpacity * tip);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export function LoomScene() {
  const group = useRef<Group>(null);
  const { weave, pull, tube } = useMemo(() => {
    const band = techBand(COLS);
    const data = new Uint8Array(COLS * ROWS * 4);
    band.forEach((row, r) => {
      for (let c = 0; c < COLS; c++) {
        const v = row[c] === '#' ? 255 : 0;
        const i = ((ROWS - 1 - r) * COLS + c) * 4;
        data.set([v, v, v, 255], i);
      }
    });
    const floats = new DataTexture(data, COLS, ROWS, RGBAFormat);
    floats.magFilter = NearestFilter;
    floats.minFilter = NearestFilter;
    floats.needsUpdate = true;
    const common = {
      uGoldDeep: { value: new Color(colors.zariAntique) },
      uGold: { value: new Color(colors.zariGold) },
      uGoldHi: { value: new Color(colors.zariHighlight) },
      uOpacity: { value: 0 },
    };
    const weave = new ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: weaveFragment,
      transparent: true,
      depthWrite: false,
      uniforms: {
        ...common,
        uFloats: { value: floats },
        uWoven: { value: 0 },
        uSilkA: { value: new Color(colors.silkMaroon) },
        uSilkB: { value: new Color('#4a0d22') },
        uWarp: { value: new Color(colors.ivory) },
        uLight: { value: new Vector3(-0.4, 0.7, 1.0) },
        uSize: { value: [PLANE_W, PLANE_H] },
      },
    });
    const pull = new ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: pullFragment,
      transparent: true,
      depthWrite: false,
      uniforms: { ...common, uOpacity: { value: 0 }, uDraw: { value: 0 } },
    });
    // The thread leaves the fell line and is pulled sideways, out of frame.
    const curve = new CatmullRomCurve3([
      new Vector3(-1.4, LOOM_Y + 0.06, 0.03),
      new Vector3(0.4, LOOM_Y + 0.08, 0.12),
      new Vector3(1.6, LOOM_Y + 0.02, 0.6),
      new Vector3(3.2, LOOM_Y - 0.25, 1.2),
      new Vector3(7, LOOM_Y - 0.9, 1.6),
    ]);
    const tube = new TubeGeometry(curve, 240, 0.03, 12, false);
    return { weave, pull, tube };
  }, []);

  useEffect(
    () => () => {
      (weave.uniforms.uFloats!.value as DataTexture).dispose();
      weave.dispose();
      pull.dispose();
      tube.dispose();
    },
    [weave, pull, tube],
  );

  useFrame(() => {
    const { loomP, loomIn } = canvasState;
    weave.uniforms.uOpacity!.value = loomIn;
    weave.uniforms.uWoven!.value = Math.min(1, Math.max(0, (loomP - 0.7) / 0.22));
    pull.uniforms.uOpacity!.value = loomIn;
    pull.uniforms.uDraw!.value = Math.min(1, Math.max(0, (loomP - 0.8) / 0.2));
    if (group.current) group.current.visible = loomIn > 0.001;
  });

  return (
    <group ref={group}>
      <mesh position={[0, LOOM_Y, 0]} material={weave}>
        <planeGeometry args={[PLANE_W, PLANE_H]} />
      </mesh>
      <mesh geometry={tube} material={pull} />
    </group>
  );
}
