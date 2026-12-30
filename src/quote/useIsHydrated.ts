import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * False in the built HTML and while React takes over the page, then true. Use
 * it for anything that differs per visit, such as dates and random numbers.
 */
export function useIsHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}
