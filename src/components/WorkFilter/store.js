/**
 * The choice in the Work page filter. The filter buttons (WorkFilter) and
 * the sections they show or hide (FilterSection) sit in different parts of
 * the page, so they share this small store instead of a common React parent.
 *
 * `null` means "All". The HTML that the build writes always uses "All", so
 * every card is there for search engines and for readers without JavaScript.
 */
import {useSyncExternalStore} from 'react';

let selected = null;
const listeners = new Set();

export function setFilter(id) {
  selected = id;
  listeners.forEach((fn) => fn());
}

function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function useFilter() {
  return useSyncExternalStore(subscribe, () => selected, () => null);
}
