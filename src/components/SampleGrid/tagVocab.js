/**
 * The tag vocabulary from docs/tags.yml, as passed to the browser by
 * plugins/work-tags.mjs: {key: {label, group}}.
 */
import {usePluginData} from '@docusaurus/useGlobalData';

export const TAG_GROUPS = [
  {id: 'organization', label: 'Organization'},
  {id: 'tools', label: 'Tools'},
  {id: 'skills', label: 'Skills'},
];

export function useTagVocab() {
  return usePluginData('work-tags').vocab;
}
