/**
 * The Work card tags and their controlled vocabulary (docs/tags.yml).
 * Used by plugins/work-tags.mjs (build-time check + data for the filter
 * chips) and by scripts/generate-llm-content.mjs (tag labels in the
 * Work page's Markdown twin).
 */
import {readFileSync, writeFileSync, mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import yaml from 'js-yaml';
import {ROOT} from './pages.mjs';

export const TAGS_FILE = path.join(ROOT, 'docs', 'tags.yml');
export const CARD_DATA_FILE = path.join(ROOT, 'src', 'components', 'SampleGrid', 'data.js');

// Display order of the groups (the permalink's first segment).
export const TAG_GROUPS = [
  {id: 'organization', label: 'Organization'},
  {id: 'tools', label: 'Tools'},
  {id: 'skills', label: 'Skills'},
];

/** docs/tags.yml as {key: {label, group}}, in file order. */
export function loadTagVocabulary(file = TAGS_FILE) {
  const raw = yaml.load(readFileSync(file, 'utf8')) || {};
  const vocab = {};
  for (const [key, value] of Object.entries(raw)) {
    const group = String(value?.permalink || '').split('/')[1];
    if (!value?.label || !TAG_GROUPS.some((g) => g.id === group)) {
      throw new Error(
        `docs/tags.yml: tag "${key}" needs a label and a permalink that starts with /organization/, /tools/, or /skills/.`
      );
    }
    vocab[key] = {label: value.label, group};
  }
  return vocab;
}

/**
 * The card arrays from data.js. package.json has no "type": "module" and
 * data.js uses `export`, so copy it to a temporary .mjs file and import
 * that. (A data: URL import fails inside the Docusaurus config loader.)
 */
export async function loadCardData(file = CARD_DATA_FILE) {
  const dir = mkdtempSync(path.join(tmpdir(), 'work-cards-'));
  const copy = path.join(dir, 'data.mjs');
  try {
    writeFileSync(copy, readFileSync(file, 'utf8'));
    return {...(await import(pathToFileURL(copy).href))};
  } finally {
    rmSync(dir, {recursive: true, force: true});
  }
}

/** Cards whose tags are not keys in the vocabulary: [{title, tag}]. */
export function findUnknownTags(cardData, vocab) {
  const unknown = [];
  for (const items of Object.values(cardData)) {
    if (!Array.isArray(items)) continue;
    for (const item of items) {
      for (const tag of item.tags || []) {
        if (!vocab[tag]) unknown.push({title: item.title, tag});
      }
    }
  }
  return unknown;
}
