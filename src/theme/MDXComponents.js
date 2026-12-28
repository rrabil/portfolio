/**
 * Adds the Docs That Work kit's "Use with AI" menu next to the page title
 * (the first-level heading) on every page built from Markdown. The
 * homepage (index.js) is plain React, so it does not use these components
 * and gets no menu. See src/components/PageTitle.
 *
 * On a story page the title is already in the color band at the top (see
 * src/components/Story), so the heading in the text is left out.
 */
import React, {useContext} from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import PageTitle, {TitleInBandContext} from '@site/src/components/PageTitle';

const OriginalH1 = MDXComponents.h1;

export default {
  ...MDXComponents,
  h1: ({children, ...props}) =>
    useContext(TitleInBandContext) ? null : (
      <PageTitle as={OriginalH1} {...props}>
        {children}
      </PageTitle>
    ),
};
