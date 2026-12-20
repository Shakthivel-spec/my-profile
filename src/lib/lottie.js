// Lottie loading: the player library is imported lazily and every JSON file is fetched once and cached.
export const ANIMATIONS = ['coding', 'tech', 'success', 'error', 'loading'];

let libPromise;
export const loadLib = () => (libPromise = libPromise || import('lottie').then((m) => m.default));

const cache = new Map();
export function loadAnim(name) {
  if (!cache.has(name)) {
    const url = new URL('../../assets/lottie/' + name + '.json?v=5', import.meta.url); // bump with every regenerated palette so browsers drop the old JSON
    cache.set(name, fetch(url).then((r) => { if (!r.ok) throw new Error('Lottie ' + name + ' ' + r.status); return r.json(); }));
  }
  return cache.get(name).catch((err) => { cache.delete(name); throw err; });
}
