/**
 * The two parts of a long page, used in the Markdown source:
 *
 *   <PageIntro>  the title and the opening text
 *   <PageBody>   everything after it, with the "On this page" menu beside it
 *
 * The look of each page is in src/css/custom.css, under the page's class
 * (`wrapperClassName` in its front matter). The Markdown twins leave out both
 * tags and keep what is inside them.
 */
import React from 'react';
import Rail, {headingLinks} from '../Rail';
import {usePageToc} from './toc';

export function PageIntro({children}) {
  return <header className="page-intro">{children}</header>;
}

export function PageBody({children}) {
  return (
    <div className="page-body">
      <Rail title="On this page" links={headingLinks(usePageToc())} />
      <div className="page-text">{children}</div>
    </div>
  );
}
