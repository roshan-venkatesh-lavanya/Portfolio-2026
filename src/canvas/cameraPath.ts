import { Vector3 } from 'three';

/** A camera path as stored in a scene's camera.json. */
export interface CameraKeys {
  /** Scene progress of each key, ascending from 0 to 1. */
  t: number[];
  pos: [number, number, number][];
  look: [number, number, number][];
  fov: number;
}

export interface CameraPath {
  sample: (p: number, pos: Vector3, look: Vector3) => void;
  fov: number;
}

const easeInOut = (s: number) => (s < 0.5 ? 2 * s * s : 1 - Math.pow(-2 * s + 2, 2) / 2);

/**
 * Position and look-at keys sampled by scroll progress (Motion system ›
 * Camera vocabulary, the JSON fallback to Theatre.js). Each beat between two
 * keys is a straight move eased with power2.inOut, so the camera settles on
 * every key. A Catmull-Rom spline was tried first, but its overshoot dipped
 * the grazing border macro under the cloth's edge (DECISIONS.md, item 66).
 */
export function cameraPath(keys: CameraKeys): CameraPath {
  const toV = (a: [number, number, number][]) => a.map(([x, y, z]) => new Vector3(x, y, z));
  const posKeys = toV(keys.pos);
  const lookKeys = toV(keys.look);
  const n = keys.t.length;
  return {
    fov: keys.fov,
    sample(p, pos, look) {
      const c = Math.min(1, Math.max(0, p));
      let i = 0;
      while (i < n - 2 && c > keys.t[i + 1]!) i++;
      const t0 = keys.t[i]!;
      const t1 = keys.t[i + 1]!;
      const s = easeInOut(t1 > t0 ? (c - t0) / (t1 - t0) : 0);
      pos.lerpVectors(posKeys[i]!, posKeys[i + 1]!, s);
      look.lerpVectors(lookKeys[i]!, lookKeys[i + 1]!, s);
    },
  };
}
