/**
 * Old page addresses and the pages they forward to. Two places read this
 * list, so an old address always forwards both versions of a page:
 *
 *   - docusaurus.config.js gives it to the redirect plugin, which writes a
 *     small forwarding page at each old address (any #section is kept).
 *   - scripts/generate-llm-content.mjs puts the page's Markdown twin at the
 *     old address too, because a static host can't forward a .md file.
 *
 * If you rename a page, add its old address here.
 */
export const REDIRECTS = [
  {from: '/docs/portfolio/samples', to: '/work'},
  {from: '/docs/portfolio/projects/dita-to-markdown-migration', to: '/work/dita-to-markdown'},
  {from: '/docs/portfolio/projects/agent-ready-docs-framework', to: '/work/agent-ready-docs'},
  {from: '/docs/portfolio/projects/intelligent-customer-assistant-docs', to: '/work/ai-bill-assistant'},
];
