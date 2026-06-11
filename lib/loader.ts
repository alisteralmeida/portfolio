/**
 * lib/loader.ts — tiny pub/sub that lets the hero (and anything else)
 * wait for the preloader to finish before running its intro animation.
 * Module-level so late subscribers still fire if the moment already passed.
 */
let loaded = false;
const subscribers = new Set<() => void>();

/** Called once by the preloader when its exit animation completes. */
export function markLoaded() {
  loaded = true;
  subscribers.forEach((fn) => fn());
  subscribers.clear();
}

/** Run `fn` when the preloader finishes (immediately if it already has). */
export function onLoaded(fn: () => void): () => void {
  if (loaded) {
    fn();
    return () => {};
  }
  subscribers.add(fn);
  return () => subscribers.delete(fn);
}

export function isLoaded() {
  return loaded;
}
