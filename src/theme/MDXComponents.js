/**
 * Adds the "View as Markdown" button next to the page title (the first-level
 * heading) on every page built from Markdown. The homepage (index.js)
 * is plain React, so it does not use these components and gets no button.
 * See src/components/PageMenu.
 */
import React from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import PageMenu from '@site/src/components/PageMenu';

const OriginalH1 = MDXComponents.h1;

export default {
  ...MDXComponents,
  h1: (props) => (
    <div className="page-title-row">
      <OriginalH1 {...props} />
      <PageMenu />
    </div>
  ),
};
