import type { Tier } from '@/src/motion/store';

interface NavigatorHints {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
}

/**
 * Device tier, per Responsive and mobile › Device tiers:
 * high = detect-gpu tier 3 on a desktop or laptop; mid = tier 2, or a modern
 * phone or tablet; low = tier 0–1, ≤ 2 GB of memory, Save-Data, or no WebGL.
 * Benchmarks are self-hosted (public/gpu-benchmarks), so no CDN is called.
 */
export async function detectTier(): Promise<Tier> {
  // ?tier=high|mid|low forces a tier, for testing on devices and in headless browsers.
  const forced = new URLSearchParams(location.search).get('tier');
  if (forced === 'high' || forced === 'mid' || forced === 'low') return forced;
  const nav = navigator as Navigator & NavigatorHints;
  if (nav.connection?.saveData) return 'low';
  if (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) return 'low';
  // One short-lived probe context, shared with detect-gpu and released at
  // once, so the page only ever holds the canvas's own WebGL context.
  const gl = probeContext();
  if (!gl) return 'low';
  try {
    const { getGPUTier } = await import('detect-gpu');
    const gpu = await getGPUTier({ benchmarksURL: '/gpu-benchmarks', glContext: gl });
    return tierFrom(gpu.tier, !!gpu.isMobile);
  } catch {
    return 'mid';
  } finally {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
}

export function tierFrom(gpuTier: number, mobile: boolean): Tier {
  if (gpuTier <= 1) return 'low';
  if (gpuTier >= 3 && !mobile) return 'high';
  return 'mid';
}

function probeContext(): WebGLRenderingContext | WebGL2RenderingContext | null {
  try {
    const c = document.createElement('canvas');
    return c.getContext('webgl2') ?? c.getContext('webgl');
  } catch {
    return null;
  }
}
