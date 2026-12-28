/**
 * The four sections of the Work page, in order. The Work page (its cards,
 * menu, and filter), the story pages, and the home page all read this list.
 *
 * `id` picks the section's color: see `[data-practice]` in src/css/custom.css.
 * `anchor` must match the ID of the section's heading in docs/index.md.
 * `picture` is the image on the section's card at the top of the Work page.
 * `groups` are the choices in the filter. A group's `id` must be in the `show`
 * list of its FilterSection in docs/index.md.
 */
import {
  productDocs,
  developerDocs,
  reportsAndTraining,
  iaKm,
  aiKnowledge,
  careerCraft,
} from './SampleGrid/data';

const practice = ({groups, ...rest}) => ({
  ...rest,
  groups,
  items: groups.flatMap((group) => group.items),
});

export const PRACTICES = [
  practice({
    id: 'tc',
    name: 'Technical Communication',
    anchor: 'technical-communication',
    picture: '/img/samples/dss-solar-bidirectional.webp',
    groups: [
      {id: 'product-docs', label: 'Product Docs', items: productDocs},
      {id: 'developer-docs', label: 'Developer Docs', items: developerDocs},
      {id: 'reports', label: 'Reports, Design, and Training', items: reportsAndTraining},
    ],
  }),
  practice({
    id: 'ka',
    name: 'Knowledge Architecture',
    anchor: 'knowledge-architecture',
    picture: '/img/samples/alistapart-article.webp',
    groups: [{id: 'knowledge-architecture', label: 'Knowledge Architecture', items: iaKm}],
  }),
  practice({
    id: 'ce',
    name: 'Content Engineering',
    anchor: 'content-engineering',
    picture: '/img/samples/dita-to-markdown-migration.webp',
    groups: [{id: 'content-engineering', label: 'Content Engineering', items: aiKnowledge}],
  }),
  practice({
    id: 'cc',
    name: 'Career & Craft',
    anchor: 'career--craft',
    picture: '/img/samples/podcast-document360.webp',
    groups: [{id: 'career-craft', label: 'Career & Craft', items: careerCraft}],
  }),
];

// The cards that open a story page, each with the section it belongs to.
const STORIES = PRACTICES.flatMap((p) =>
  p.items.filter((item) => item.page).map((card) => ({card, practice: p}))
);

const samePath = (a, b) => a.replace(/\/$/, '') === b.replace(/\/$/, '');

/** The story at this address, and the story after it (the last one goes back to the first). */
export function findStory(path) {
  const index = STORIES.findIndex(({card}) => samePath(card.href, path));
  if (index === -1) return null;
  return {...STORIES[index], next: STORIES[(index + 1) % STORIES.length]};
}
