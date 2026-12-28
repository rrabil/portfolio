/**
 * Shared route/frontmatter logic for the machine-readable content layer:
 * used by scripts/generate-llm-content.mjs (the build step that produces
 * the Markdown twins, alternate-link tags, and llms.txt) and by the
 * checks/md-twin-checker and checks/llms-txt-checker modules that verify
 * that output. Keeping this in one place means the checks can't drift
 * from what the generator actually does.
 */

import {readFileSync, mkdirSync, existsSync, readdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.join(__dirname, '..', '..');
export const BUILD_DIR = path.join(ROOT, 'build');

// Must match `baseUrl` in docusaurus.config.js.
export const BASE_URL = '/';

// Must match `url` in docusaurus.config.js (no trailing slash). Used to
// build the absolute links that agents need: llms.txt entries, the
// llms.txt directives, and internal links inside the Markdown twins.
export const SITE_URL = 'https://portfolio.richardrabil.com';

// The docs/ prefix must match `docs.routeBasePath` in docusaurus.config.js.
export const PAGE_SOURCE_ROOTS = [
  {dir: path.join(ROOT, 'src', 'pages'), routePrefix: ''},
  {dir: path.join(ROOT, 'docs'), routePrefix: 'work'},
];

/** `top_pages` from sample.meta.yml as routes, in order: ['/', '/work', …]. */
export function topRoutes() {
  const meta = readFileSync(path.join(ROOT, 'sample.meta.yml'), 'utf8');
  const list = meta.match(/^top_pages:\r?\n((?:\s+-\s+\S+\r?\n?)+)/m);
  if (!list) throw new Error('No top_pages list in sample.meta.yml.');
  return [...list[1].matchAll(/-\s+(\S+)/g)].map(([, p]) => p.replace(/(.)\/$/, '$1'));
}

export const HOME_SOURCE = path.join(ROOT, 'src', 'pages', 'home.md');
export const HOME_ROUTE = '/';

export function walkMarkdownFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdownFiles(full));
    } else if (entry.isFile() && /\.mdx?$/.test(entry.name) && !entry.name.startsWith('_')) {
      results.push(full);
    }
  }
  return results;
}

// This repo's frontmatter is a flat list of `key: value` strings (see
// docs/*.md, src/pages/*.md) — no nested YAML — so a hand-rolled parser
// avoids adding a dependency just for this.
export function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    let value = kv[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[kv[1]] = value;
  }
  return data;
}

export function sourceToRoute(sourceFile, root) {
  const rel = path
    .relative(root.dir, sourceFile)
    .replace(/\\/g, '/')
    .replace(/\.mdx?$/, '')
    // An index file is its folder's own page: docs/index.md -> /work
    .replace(/(^|\/)index$/, '');
  const segments = [root.routePrefix, rel].filter(Boolean);
  return '/' + segments.join('/');
}

export function routeToBuildDir(route) {
  return route === '/' ? BUILD_DIR : path.join(BUILD_DIR, ...route.split('/').filter(Boolean));
}

// /about -> /about/index.md ; / -> /index.md
export function mdTwinPublicHref(route) {
  const trimmed = route === '/' ? '' : `${route.replace(/^\//, '')}/`;
  return `${BASE_URL}${trimmed}index.md`;
}

/**
 * All content pages generated from a Markdown source, excluding the
 * homepage (src/pages/home.md is a hand-authored twin of index.js, not a
 * generated page — see docusaurus.config.js `pages.exclude` and
 * AGENTS.md "Machine-readable content layer").
 */
export function collectPages() {
  const pages = [];
  for (const root of PAGE_SOURCE_ROOTS) {
    if (!existsSync(root.dir)) continue;
    for (const sourceFile of walkMarkdownFiles(root.dir)) {
      if (sourceFile === HOME_SOURCE) continue;
      const raw = readFileSync(sourceFile, 'utf8');
      const route = sourceToRoute(sourceFile, root);
      const frontmatter = parseFrontmatter(raw);
      pages.push({
        route,
        sourceFile,
        raw,
        title: frontmatter.title || null,
        description: frontmatter.description || null,
      });
    }
  }
  return pages;
}

// /about -> https://portfolio.richardrabil.com/about/index.md
export function mdTwinAbsoluteUrl(route) {
  return SITE_URL + mdTwinPublicHref(route);
}

export const LLMS_TXT_URL = `${SITE_URL}/llms.txt`;

// The line added to the top of every published twin (after front matter).
export const TWIN_DIRECTIVE = `> For the complete documentation index, see [llms.txt](${LLMS_TXT_URL})`;

const FRONTMATTER = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/;

/** Put TWIN_DIRECTIVE after the front matter (or at the top if none). */
export function addTwinDirective(raw) {
  if (raw.includes(TWIN_DIRECTIVE)) return raw;
  const fm = raw.match(FRONTMATTER);
  const head = fm ? fm[0].replace(/\r?\n?$/, '\n') : '';
  const rest = fm ? raw.slice(fm[0].length).replace(/^(\r?\n)+/, '') : raw;
  return `${head}${fm ? '\n' : ''}${TWIN_DIRECTIVE}\n\n${rest}`;
}

/**
 * Rewrite root-relative Markdown links into absolute URLs, because a
 * root-relative link means nothing once an agent has copied the Markdown
 * somewhere else. A link to a page goes to that page's Markdown twin, so an
 * agent can keep reading Markdown: `](/about)` -> `](https://…/about/index.md)`,
 * and `](/x#y)` -> `](https://…/x/index.md#y)`. A link to a file (an image or
 * a PDF) keeps its path: `](/img/a.png)` -> `](https://…/img/a.png)`.
 *
 * Left alone: external links, `#anchor` links, and anything inside fenced
 * code blocks or inline code.
 */
export function rewriteInternalLinks(raw) {
  const rewriteLine = (line) =>
    line
      .split(/(`[^`]*`)/)
      .map((part, i) =>
        i % 2 === 1
          ? part
          : part.replace(/\]\((\/[^)\s#?]*)([?#][^)\s]*)?\)/g, (whole, p, suffix = '') => {
              if (p.startsWith('//')) return whole; // protocol-relative: external
              const last = p.split('/').pop();
              if (/\.[a-z0-9]+$/i.test(last)) return `](${SITE_URL}${p}${suffix})`; // a file, not a page
              const withSlash = p.endsWith('/') ? p : `${p}/`;
              return `](${SITE_URL}${withSlash}index.md${suffix})`;
            })
      )
      .join('');

  let inFence = null;
  return raw
    .split('\n')
    .map((line) => {
      const fence = line.match(/^\s*(`{3,}|~{3,})/);
      if (fence) {
        if (!inFence) inFence = fence[1][0];
        else if (fence[1][0] === inFence) inFence = null;
        return line;
      }
      return inFence ? line : rewriteLine(line);
    })
    .join('\n');
}

export {mkdirSync, existsSync};

// Plain-Markdown version of src/components/PipelineDiagram. Keep the two in
// sync: same steps, same tools, same two steps that only report.
export const PIPELINE_DIAGRAM_MARKDOWN = [
  '1. **Source:** Markdown in Git. Plain text. Every change is a commit.',
  '2. **Gated pipeline:** Lint (Vale), Link Check (Lychee), Build (Docusaurus), Content Checks (custom scripts), Agent Score (AFDocs), Deploy (GitHub Pages). Lint, Build, and Content Checks must pass before the deploy. Link Check and Agent Score report problems but don\'t stop it.',
  '3. **Two outputs:**',
  '   - For people: a web page, designed for reading in a browser.',
  '   - For agents: a Markdown twin and an `llms.txt` entry, clean source that an AI agent reads without scraping.',
].join('\n');

// Plain-Markdown version of src/components/MigrationDiagram. Keep the two
// in sync.
export const MIGRATION_DIAGRAM_MARKDOWN =
  '**Diagram:** DITA publications are converted and repaired, then routed as Markdown files into several Git repositories.';

// Plain-Markdown version of src/components/AgentReadyDiagram. Keep the two
// in sync.
export const AGENT_READY_DIAGRAM_MARKDOWN =
  '**Diagram:** One Markdown source becomes a web page with a "Use with AI" button for people. The Markdown twin and `llms.txt` file for AI agents are generated from that page.';

// Plain-Markdown version of src/components/KitDiagram. Keep the two in sync.
export const KIT_DIAGRAM_MARKDOWN =
  '**Diagram:** The kit is a blueprint that builds each new site. Every site calls one shared pipeline that checks style, checks links, builds the site, and runs the agent checks.';

// Plain-Markdown version of src/components/SkillsLibraryDiagram. Keep the
// two in sync.
export const SKILLS_LIBRARY_DIAGRAM_MARKDOWN =
  '**Diagram:** One shared library of skills is split into two plugins, docs and dev. Every project and agent installs the plugins from that one library.';

/**
 * Turn MDX-only code in a published twin into plain Markdown, so a person
 * who copies the page (or an agent that reads it) gets text, not site code.
 * The source files keep their MDX. Lines inside fenced code blocks are left
 * alone. What changes:
 *
 *   - Front matter keeps only `title` and `description`; site settings
 *     such as `sidebar_position` are dropped.
 *   - `import …` / `export …` lines are removed (MDX module code).
 *   - `<SampleGrid items={name} />` becomes a Markdown list of the cards in
 *     `sampleData[name]` (from src/components/SampleGrid/data.js).
 *   - Layout tags are dropped: `<PageIntro>`, `<PageBody>`, and, on the Work
 *     page, `<SectionCards />`, `<WorkSections>`, and `<FilterSection …>`.
 *     The content inside them stays.
 *   - `<PipelineDiagram />` becomes PIPELINE_DIAGRAM_MARKDOWN, a numbered
 *     list of the same source, steps, and outputs.
 *   - `<MigrationDiagram />` becomes MIGRATION_DIAGRAM_MARKDOWN, a one-line
 *     description of the diagram.
 *   - `<AgentReadyDiagram />` becomes AGENT_READY_DIAGRAM_MARKDOWN, a short
 *     description of the diagram.
 *   - `<KitDiagram />` and `<SkillsLibraryDiagram />` become
 *     KIT_DIAGRAM_MARKDOWN and SKILLS_LIBRARY_DIAGRAM_MARKDOWN.
 *   - `<WorkTags skills="…" tools="…" docs="…" />` becomes a list of the same
 *     labels, plus the documentation link if there is one.
 *   - A JSX `<img src={require('@site/static/…').default} alt="…" />`
 *     becomes a Markdown image with an absolute URL, and the layout
 *     `<div className={…}>` wrapped around it is dropped.
 *
 * Anything else that looks like JSX is left as is, and md-twin-checker
 * flags it (see findMdxLeftovers), so a new component can't slip through.
 */
export function stripMdxForTwin(raw, sampleData = {}) {
  const fm = raw.match(FRONTMATTER);
  if (fm) {
    const keep = fm[0]
      .split(/\r?\n/)
      .filter((l) => /^(title|description):/.test(l));
    raw = (keep.length ? `---\n${keep.join('\n')}\n---\n` : '') + raw.slice(fm[0].length);
  }
  const lines = raw.split('\n');
  const out = [];
  let inFence = null;
  let inImport = false;
  for (const line of lines) {
    const fence = line.match(/^\s*(`{3,}|~{3,})/);
    if (fence) {
      if (!inFence) inFence = fence[1][0];
      else if (fence[1][0] === inFence) inFence = null;
      out.push(line);
      continue;
    }
    if (inFence) {
      out.push(line);
      continue;
    }
    if (inImport) {
      if (/;\s*$/.test(line) || /from\s+['"][^'"]+['"]\s*;?\s*$/.test(line)) inImport = false;
      continue;
    }
    if (/^(import|export)\s/.test(line)) {
      const done = /;\s*$/.test(line) || /from\s+['"][^'"]+['"]\s*;?\s*$/.test(line) || /^import\s+['"]/.test(line);
      if (!done) inImport = true;
      continue;
    }
    if (/^\s*(<SectionCards\s*\/>|<\/?(PageIntro|PageBody|WorkSections|FilterSection)(\s[^>]*)?>)\s*$/.test(line)) {
      continue;
    }
    if (/^\s*<PipelineDiagram\s*\/>\s*$/.test(line)) {
      out.push(PIPELINE_DIAGRAM_MARKDOWN);
      continue;
    }
    if (/^\s*<MigrationDiagram\s*\/>\s*$/.test(line)) {
      out.push(MIGRATION_DIAGRAM_MARKDOWN);
      continue;
    }
    if (/^\s*<AgentReadyDiagram\s*\/>\s*$/.test(line)) {
      out.push(AGENT_READY_DIAGRAM_MARKDOWN);
      continue;
    }
    if (/^\s*<KitDiagram\s*\/>\s*$/.test(line)) {
      out.push(KIT_DIAGRAM_MARKDOWN);
      continue;
    }
    if (/^\s*<SkillsLibraryDiagram\s*\/>\s*$/.test(line)) {
      out.push(SKILLS_LIBRARY_DIAGRAM_MARKDOWN);
      continue;
    }
    if (/^\s*<WorkTags\s[^>]*\/>\s*$/.test(line)) {
      for (const [, name, tags] of line.matchAll(/\b(skills|tools)="([^"]*)"/g)) {
        out.push(`- **${name[0].toUpperCase()}${name.slice(1)}:** ${tags}`);
      }
      const docs = line.match(/\bdocs="([^"]*)"/);
      if (docs) out.push(`- **Docs:** [Read the documentation](${docs[1]})`);
      continue;
    }
    const grid = line.match(/^\s*<SampleGrid\s+items=\{(\w+)\}(?:\s+(?:layout="\w+"|headingLevel=\{\d\}))*\s*\/>\s*$/);
    if (grid) {
      const items = sampleData[grid[1]];
      if (!Array.isArray(items)) {
        throw new Error(`No sample data named "${grid[1]}" for <SampleGrid> in a Markdown twin.`);
      }
      for (const item of items) {
        // rewriteInternalLinks makes root-relative links absolute afterward.
        out.push(`- **[${item.title}](${item.href})** (${item.meta}): ${item.blurb}`);
      }
      continue;
    }
    out.push(line);
  }

  let text = out.join('\n');
  // JSX images that use require() -> Markdown images with absolute URLs.
  text = text.replace(
    /<img\b[^>]*?src=\{require\(['"]@site\/static\/([^'"]+)['"]\)\.default\}[^>]*?\/>/gs,
    (whole, file) => {
      const alt = (whole.match(/\balt="([^"]*)"/) || [])[1] || '';
      return `![${alt}](${SITE_URL}/${file})`;
    }
  );
  // Layout-only wrappers: <div className={…}> … </div> around plain content.
  text = text.replace(/^<div\s+className=\{[^}]*\}>\s*\n([\s\S]*?)\n<\/div>[ \t]*$/gm, (whole, inner) =>
    inner.replace(/^\s+/gm, '')
  );
  return text.replace(/\n{3,}/g, '\n\n');
}

/**
 * Lines in a published twin that still look like MDX/JSX code (outside
 * fenced code blocks). Used by md-twin-checker. Returns [{line, text}].
 */
export function findMdxLeftovers(raw) {
  const found = [];
  let inFence = null;
  raw.split('\n').forEach((line, i) => {
    const fence = line.match(/^\s*(`{3,}|~{3,})/);
    if (fence) {
      if (!inFence) inFence = fence[1][0];
      else if (fence[1][0] === inFence) inFence = null;
      return;
    }
    if (inFence) return;
    const noCode = line.replace(/`[^`]*`/g, '');
    if (
      /^(import|export)\s/.test(noCode) ||
      /<[A-Z][A-Za-z0-9]*[\s/>]/.test(noCode) ||
      /\bclassName=/.test(noCode) ||
      /\brequire\(/.test(noCode)
    ) {
      found.push({line: i + 1, text: line.trim()});
    }
  });
  return found;
}
