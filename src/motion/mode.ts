/**
 * View mode: 'quick' (Quick View, the server baseline) or 'cinema'.
 *
 * The decision is made before first paint by MODE_SCRIPT (inlined in <head>),
 * so cinema layout never shifts content after load. Order of precedence:
 * ?view= in the URL, then the visitor's saved choice, then the automatic
 * default (Quick View for reduced motion, Save-Data or ≤ 2 GB of memory).
 */
export type ViewMode = 'quick' | 'cinema';

export const MODE_KEY = 'taana-baana:view';
/** The last detected device tier, so repeat visits choose a mode without waiting. */
export const TIER_KEY = 'taana-baana:tier';

/**
 * Runs in <head> before paint. Keep it tiny, dependency-free and ES5. With no
 * saved choice it probes the WebGL renderer once (a context it releases at
 * once) so software rendering starts in Quick View rather than switching later.
 */
export const MODE_SCRIPT = `(function(){try{
var d=document.documentElement,k=${JSON.stringify(MODE_KEY)},tk=${JSON.stringify(TIER_KEY)},m=null,
q=new URLSearchParams(location.search),v=q.get('view'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(location.pathname!=='/'){return}
if(rm){d.setAttribute('data-rm','')}
if(v==='quick'||v==='cinema'){m=v;localStorage.setItem(k,v)}else{var s=localStorage.getItem(k);if(s==='quick'||s==='cinema'){m=s}}
if(!m){
var c=navigator.connection,mem=navigator.deviceMemory,t=q.get('tier')||localStorage.getItem(tk);
m=(rm||(c&&c.saveData)||(mem&&mem<=2)||t==='low')?'quick':'cinema';
if(m==='cinema'&&!t){
var gl=document.createElement('canvas').getContext('webgl'),r='';
if(gl){var x=gl.getExtension('WEBGL_debug_renderer_info');r=x?gl.getParameter(x.UNMASKED_RENDERER_WEBGL):'';var lc=gl.getExtension('WEBGL_lose_context');if(lc){lc.loseContext()}}
if(!gl||/swiftshader|llvmpipe|softpipe|software|basic render/i.test(r)){m='quick'}
}
d.setAttribute('data-auto','')}
d.setAttribute('data-mode',m)
}catch(e){}})();`.replace(/\n/g, '');

export function currentMode(): ViewMode {
  return document.documentElement.dataset.mode === 'cinema' ? 'cinema' : 'quick';
}

/** True when the mode came from the automatic default, not from the visitor. */
export function isAutoMode(): boolean {
  return document.documentElement.hasAttribute('data-auto');
}

export function prefersReducedMotion(): boolean {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Applies a mode the visitor chose, and remembers it. */
export function saveMode(mode: ViewMode) {
  const d = document.documentElement;
  d.dataset.mode = mode;
  d.removeAttribute('data-auto');
  try {
    localStorage.setItem(MODE_KEY, mode);
  } catch {
    // Private mode or storage disabled: the choice lasts for this page view.
  }
  const url = new URL(location.href);
  if (url.searchParams.has('view')) {
    url.searchParams.delete('view');
    history.replaceState(history.state, '', url);
  }
}
