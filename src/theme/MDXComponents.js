/**
 * Adds the Docs That Work kit's "Use with AI" menu next to the page title
 * (the first-level heading) on every page built from Markdown. The
 * homepage (index.js) is plain React, so it does not use these components
 * and gets no menu. See src/components/UseWithAI.
 *
 * Three options, on purpose (Richard's choice, 2026-12-13): Copy as
 * Markdown, View as Markdown, and View llms.txt. No Open in ChatGPT/Claude.
 */
import React from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import keepHyphenatedWords from '@site/src/components/keepHyphenatedWords';
import UseWithAI from '@site/src/components/UseWithAI';

const OriginalH1 = MDXComponents.h1;
const MENU_OPTIONS = ['copy-markdown', 'view-markdown', 'view-llms-txt'];

export default {
  ...MDXComponents,
  h1: ({children, ...props}) => (
    <div className="page-title-row">
      <OriginalH1 {...props}>{keepHyphenatedWords(children)}</OriginalH1>
      <UseWithAI options={MENU_OPTIONS} />
    </div>
  ),
};
