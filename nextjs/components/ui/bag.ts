'use client';

import { useSyncExternalStore } from 'react';

// The bag counter in the nav, shared with the Add to bag buttons. Nothing is stored.
let count = 0;
const listeners = new Set<() => void>();

export function addToBag() {
  count += 1;
  listeners.forEach(listener => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useBagCount() {
  return useSyncExternalStore(subscribe, () => count, () => 0);
}
