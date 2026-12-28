/**
 * The layout for the pages in docs/. A page that has a "Read more" card on the
 * Work page is a story, and it gets the story layout. The Work page itself
 * sets its own layout in docs/index.md.
 */
import React from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import MDXContent from '@theme/MDXContent';
import ContentVisibility from '@theme/ContentVisibility';
import DocItemFooter from '@theme/DocItem/Footer';
import Story from '@site/src/components/Story';
import {findStory} from '@site/src/components/practices';

export default function DocItemLayout({children}) {
  const {metadata} = useDoc();
  const story = findStory(metadata.permalink);
  const content = <MDXContent>{children}</MDXContent>;
  return (
    <>
      <ContentVisibility metadata={metadata} />
      {story ? (
        <Story story={story}>{content}</Story>
      ) : (
        <article className="page prose">
          {content}
          <DocItemFooter />
        </article>
      )}
    </>
  );
}
