'use client';

import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import {
  CanvasTexture,
  Color,
  LinearMipmapLinearFilter,
  type Mesh,
  ShaderMaterial,
  Vector2,
  Vector3,
} from 'three';
import { noise, thread, zariSilk } from '@/src/shaders/common/chunks';
import { colors } from '@/src/styles/tokens';
import { canvasState } from '@/src/canvas/state';
import { BORDER_H, paintSareeMask, SAREE_H, SAREE_W } from './sareeTexture';

const vertex = /* glsl */ `
uniform float uFold;
uniform float uTime;
uniform float uPleats;
uniform float uPleatDepth;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNormalW;

void main() {
  vUv = uv;
  vec3 p = position;
  float env = smoothstep(0.0, 1.0, uFold);
  float k = uPleats * 6.2831853 / ${SAREE_W.toFixed(1)};
  // Silk is never flat: a slow breathing ripple.
  float ripple = sin(p.x * 0.6 + uTime * 0.35) * 0.035 + sin(p.y * 0.9 - uTime * 0.25) * 0.025;
  // Fold and drape (clothDrape): pleats deepen, the cloth gathers and falls away.
  float pleat = sin(p.x * k) * uPleatDepth * env;
  float dzdx = cos(p.x * 0.6 + uTime * 0.35) * 0.021 + cos(p.x * k) * k * uPleatDepth * env;
  float dzdy = cos(p.y * 0.9 - uTime * 0.25) * 0.0225;
  p.z += ripple + pleat;
  p.x *= 1.0 - 0.3 * env;
  p.y -= env * env * (12.0 + 2.0 * sin(position.x * 0.4));
  vec3 n = normalize(vec3(-dzdx, -dzdy, 1.0));
  vNormalW = normalize(mat3(modelMatrix) * n);
  vec4 w = modelMatrix * vec4(p, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

const fragment = /* glsl */ `
uniform sampler2D uMask;
uniform vec3 uSilkA;
uniform vec3 uSilkB;
uniform vec3 uGoldDeep;
uniform vec3 uGold;
uniform vec3 uGoldHi;
uniform vec3 uLight;
uniform float uSheenShift;
uniform float uThreads;
uniform float uOpacity;
uniform vec2 uSize;
uniform float uTextShade;
uniform vec2 uResolution;
uniform float uPortrait;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNormalW;
${noise}
${thread}
${zariSilk}

void main() {
  float m = texture2D(uMask, vUv).r;
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorld);
  // The light swings with scroll, so the metallic sheen slides along the zari.
  vec3 L = normalize(uLight + vec3(uSheenShift * 1.6, uSheenShift * 0.4, 0.0));
  vec2 p = vUv * uSize;
  float slub = (vnoise(p * vec2(1.5, 24.0)) - 0.5) * 0.06;
  vec3 silk = silkColour(p, uThreads, N, V, L, uSilkA, uSilkB) * (1.0 + slub);
  vec3 zari = zariColour(p, uThreads, N, V, L, uGoldDeep, uGold, uGoldHi);
  // Half-strength mask (body butis) weaves antique gold; full strength (border) shines.
  zari *= mix(0.55, 1.0, smoothstep(0.65, 0.95, m));
  vec3 col = mix(silk, zari, smoothstep(0.12, 0.5, m));
  // Light falls off behind the HTML text (left on wide screens, top on tall),
  // so the name and lines keep their contrast over the butis.
  vec2 sp = gl_FragCoord.xy / uResolution;
  float zone = mix(1.0 - smoothstep(0.2, 0.68, sp.x), smoothstep(0.08, 0.3, sp.y), uPortrait);
  col *= 1.0 - 0.5 * uTextShade * zone;
  gl_FragColor = vec4(col, uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/** Scene 1: a Kanchipuram silk with a zari border, drawn by the zari and silkSheen shaders. */
export function HeroScene({ portrait, detail }: { portrait: boolean; detail: 'high' | 'mid' }) {
  const mesh = useRef<Mesh>(null);
  const tmpSize = useMemo(() => new Vector2(), []);
  const material = useMemo(() => {
    const tex = new CanvasTexture(
      paintSareeMask(detail === 'high' ? 192 : 128, { butta: !portrait }),
    );
    tex.generateMipmaps = true;
    tex.minFilter = LinearMipmapLinearFilter;
    tex.anisotropy = 8;
    return new ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uMask: { value: tex },
        uSilkA: { value: new Color(colors.silkMaroon) },
        uSilkB: { value: new Color('#4a0d22') },
        uGoldDeep: { value: new Color(colors.zariAntique) },
        uGold: { value: new Color(colors.zariGold) },
        uGoldHi: { value: new Color(colors.zariHighlight) },
        uLight: { value: new Vector3(-0.5, 0.6, 1.0) },
        uSheenShift: { value: 0 },
        uThreads: { value: detail === 'high' ? 36 : 28 },
        uOpacity: { value: 0 },
        uSize: { value: [SAREE_W, SAREE_H] },
        uFold: { value: 0 },
        uTime: { value: 0 },
        uPleats: { value: 9 },
        uPleatDepth: { value: 0.35 },
        uTextShade: { value: 0 },
        uResolution: { value: [1, 1] },
        uPortrait: { value: 0 },
      },
    });
  }, [detail, portrait]);

  useEffect(
    () => () => {
      (material.uniforms.uMask!.value as CanvasTexture).dispose();
      material.dispose();
    },
    [material],
  );

  useFrame((state, dt) => {
    const u = material.uniforms;
    const px = state.gl.getDrawingBufferSize(tmpSize);
    u.uResolution!.value = [px.x, px.y];
    u.uPortrait!.value = portrait ? 1 : 0;
    const { heroP, heroIn, reduced } = canvasState;
    u.uOpacity!.value = heroIn;
    u.uSheenShift!.value = heroP * 2 - 1;
    u.uFold!.value = Math.max(0, (heroP - 0.82) / 0.18);
    u.uTextShade!.value = Math.min(1, Math.max(0, (heroP - 0.45) / 0.15));
    if (!reduced) u.uTime!.value += dt;
    if (mesh.current) mesh.current.visible = heroIn > 0.001;
  });

  const segX = detail === 'high' ? 220 : 120;
  return (
    <mesh
      ref={mesh}
      rotation={[0, 0, portrait ? Math.PI / 2 : 0]}
      material={material}
      frustumCulled={false}
    >
      <planeGeometry args={[SAREE_W, SAREE_H, segX, Math.round(segX * (SAREE_H / SAREE_W))]} />
    </mesh>
  );
}

export { BORDER_H };
