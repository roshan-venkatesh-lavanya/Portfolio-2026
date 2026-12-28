/**
 * Shared GLSL chunks (Tech stack and shaders › Shader specs): hashing and
 * value noise, the rounded thread profile, and the Kajiya-Kay anisotropic
 * highlight used by silk and zari.
 */
export const noise = /* glsl */ `
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
             mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * vnoise(p); p *= 2.03; a *= 0.5; }
  return v;
}
`;

export const thread = /* glsl */ `
// Rounded thread cross-section: 0 at the edges, 1 at the crown.
float threadProfile(float f) { return sin(clamp(f, 0.0, 1.0) * 3.14159265); }

// Kajiya-Kay: highlight along a fibre with tangent T.
float kajiyaKay(vec3 T, vec3 H, float shininess) {
  float th = dot(T, H);
  return pow(sqrt(max(0.0, 1.0 - th * th)), shininess);
}

// Fades fine structure out where it would alias (moiré) at distance.
float detailFade(vec2 coord) {
  vec2 w = fwidth(coord);
  return 1.0 - smoothstep(0.25, 0.7, max(w.x, w.y));
}
`;

/** Plain weave with zari floats: returns the surface colour of one point. */
export const zariSilk = /* glsl */ `
vec3 silkColour(vec2 p, float threads, vec3 N, vec3 V, vec3 L, vec3 silkA, vec3 silkB) {
  vec2 t = p * threads;
  vec2 f = fract(t);
  vec2 id = floor(t);
  // Plain weave: warp over in one cell, weft over in the next. Shot silk uses a
  // different colour for each, so the cloth changes tone with the angle.
  float over = mod(id.x + id.y, 2.0);
  float across = mix(f.y, f.x, over);
  float prof = threadProfile(across);
  float gap = smoothstep(0.0, 0.14, across) * smoothstep(1.0, 0.86, across);
  float fade = detailFade(t);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  vec3 warpC = mix(silkB, silkA, pow(ndv, 0.6));
  vec3 weftC = mix(silkA, silkB, pow(1.0 - ndv, 1.5) * 0.6);
  vec3 silk = mix(weftC, warpC, mix(0.5, over, fade * 0.35));
  float diff = 0.6 + 0.4 * clamp(dot(N, L), 0.0, 1.0);
  vec3 H = normalize(L + V);
  vec3 T = normalize(mix(vec3(1.0, 0.35, 0.0), mix(vec3(1.0, 0.0, 0.0), vec3(0.0, 1.0, 0.0), over), fade));
  float aniso = kajiyaKay(T, H, 36.0) * mix(1.0, prof, fade);
  float relief = mix(1.0, (0.82 + 0.18 * prof) * (0.72 + 0.28 * gap), fade);
  return silk * diff * relief + aniso * 0.07 * vec3(1.0, 0.85, 0.8);
}

vec3 zariColour(vec2 p, float threads, vec3 N, vec3 V, vec3 L, vec3 deep, vec3 gold, vec3 hi) {
  float zt = p.y * threads * 1.6;
  float zf = fract(zt);
  float twist = fract(p.x * threads * 2.4 + zt * 0.5);
  float fade = detailFade(vec2(p.x * threads * 2.4, zt));
  vec3 Tz = normalize(vec3(1.0, (twist - 0.5) * 0.7 * fade, 0.0));
  vec3 H = normalize(L + V);
  float spec = kajiyaKay(Tz, H, 26.0);
  float prof = mix(0.8, threadProfile(zf), fade);
  float diff = 0.45 + 0.55 * clamp(dot(N, L), 0.0, 1.0);
  return mix(deep, gold, prof) * diff + hi * spec * 1.25 * prof;
}
`;
