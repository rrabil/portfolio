// @ts-check

/**
 * The Work sidebar follows the four sections of the Work page (samples.md).
 * A section with project stories is a category that lists them; a section
 * without stories is a plain link to its place on the page.
 *
 * To add a story: put the page in docs/portfolio/projects/, then add its ID
 * to `items` of the right section below. For a section's first story, turn
 * its workLink() into a workSection().
 */
const WORK = '/docs/portfolio/samples/';

const workLink = (label, anchor) => ({
  type: 'link',
  label,
  href: `${WORK}#${anchor}`,
});

// A category can link only to a doc, not to a heading, so the address goes
// in customProps (see src/theme/DocSidebarItem/Category).
const workSection = (label, anchor, items) => ({
  type: 'category',
  label,
  collapsed: false,
  customProps: {href: `${WORK}#${anchor}`},
  items,
});

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  portfolioSidebar: [
    {
      type: 'category',
      label: 'Work',
      link: {type: 'doc', id: 'portfolio/samples'},
      collapsible: false,
      items: [
        workSection('Technical Communication', 'technical-communication', [
          'portfolio/projects/intelligent-customer-assistant-docs',
        ]),
        workLink('Knowledge Architecture', 'knowledge-architecture'),
        workSection('Content Engineering', 'content-engineering', [
          'portfolio/projects/dita-to-markdown-migration',
          'portfolio/projects/agent-ready-docs-framework',
        ]),
        workLink('Career & Craft', 'career--craft'),
      ],
    },
  ],
};

export default sidebars;
