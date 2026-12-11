/**
 * Local Docusaurus plugin for the Work page tags.
 *
 * - Fails the build when a card in src/components/SampleGrid/data.js uses a
 *   tag that docs/tags.yml does not define (a misspelled or invented tag).
 * - Passes the vocabulary (key -> label and group) to the browser, so the
 *   filter chips and card tags show labels such as "Oracle Utilities".
 *   Components read it with usePluginData('work-tags').
 */
import {loadTagVocabulary, loadCardData, findUnknownTags, TAGS_FILE, CARD_DATA_FILE} from '../scripts/lib/work-tags.mjs';

export default function workTagsPlugin() {
  return {
    name: 'work-tags',
    getPathsToWatch() {
      return [TAGS_FILE, CARD_DATA_FILE];
    },
    async loadContent() {
      const vocab = loadTagVocabulary();
      const unknown = findUnknownTags(await loadCardData(), vocab);
      if (unknown.length) {
        const list = unknown.map((u) => `  - "${u.tag}" on "${u.title}"`).join('\n');
        throw new Error(
          `Work card tags not found in docs/tags.yml:\n${list}\nAdd the tag to docs/tags.yml on purpose, or use an existing tag.`
        );
      }
      return {vocab};
    },
    async contentLoaded({content, actions}) {
      actions.setGlobalData(content);
    },
  };
}
