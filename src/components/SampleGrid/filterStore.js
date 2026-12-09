/**
 * The selected topic on the Work page, shared by the filter chips
 * (TopicFilter), each card grid (SampleGrid), and each section wrapper
 * (FilterSection). They sit in different places in the Markdown, so they
 * share this small store instead of a common React parent.
 *
 * `null` means "All". The server-rendered page (and any visit without
 * JavaScript) always uses "All", so every card is in the HTML.
 */
import {useSyncExternalStore} from 'react';

let selected = null;
const listeners = new Set();

export function setTopic(topic) {
  selected = topic;
  listeners.forEach((fn) => fn());
}

function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function useTopic() {
  return useSyncExternalStore(subscribe, () => selected, () => null);
}

export function matches(item, topic) {
  return topic === null || (item.tags || []).includes(topic);
}
