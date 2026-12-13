/**
 * Adds the Docs That Work kit's "Use with AI" menu next to the page title
 * (the first-level heading) on every page built from Markdown. The
 * homepage (index.js) is plain React, so it does not use these components
 * and gets no menu. See src/components/UseWithAI.
 *
 * Two options only, on purpose (Richard's choice, 2026-12-13): View as
 * Markdown and View llms.txt. No Copy and no Open in ChatGPT/Claude here.
 */
import React from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import UseWithAI from '@site/src/components/UseWithAI';

const OriginalH1 = MDXComponents.h1;
const MENU_OPTIONS = ['view-markdown', 'view-llms-txt'];

export default {
  ...MDXComponents,
  h1: (props) => (
    <div className="page-title-row">
      <OriginalH1 {...props} />
      <UseWithAI options={MENU_OPTIONS} />
    </div>
  ),
};
