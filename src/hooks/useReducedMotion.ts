'use client';
import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(callback: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

const getSnapshot = () => window.matchMedia(QUERY).matches;

// SSR/first-paint default. Must be false so the server-rendered markup
// matches the client's first render and hydration never mismatches.
const getServerSnapshot = () => false;

/** True when the visitor has asked their OS for reduced motion. Reactive. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
