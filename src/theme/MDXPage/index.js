/**
 * The layout for About Me, Resume, and How I Built This. It replaces the
 * Docusaurus layout (a centered column and a list of headings on the right)
 * with a full-width page, because each of these pages sets its own layout.
 */
import React from 'react';
import clsx from 'clsx';
import {PageMetadata, HtmlClassNameProvider, ThemeClassNames} from '@docusaurus/theme-common';
import Layout from '@theme/Layout';
import MDXContent from '@theme/MDXContent';
import ContentVisibility from '@theme/ContentVisibility';
import {PageTocContext} from '@site/src/components/PageLayout/toc';

export default function MDXPage({content: Content}) {
  const {metadata, assets} = Content;
  const {title, description, frontMatter} = metadata;
  return (
    <HtmlClassNameProvider
      className={clsx(ThemeClassNames.wrapper.mdxPages, frontMatter.wrapperClassName, ThemeClassNames.page.mdxPage)}>
      <Layout>
        <PageMetadata
          title={title}
          description={description}
          keywords={frontMatter.keywords}
          image={assets.image ?? frontMatter.image}
        />
        <main>
          <ContentVisibility metadata={metadata} />
          <article className="page prose">
            <PageTocContext.Provider value={Content.toc}>
              <MDXContent>
                <Content />
              </MDXContent>
            </PageTocContext.Provider>
          </article>
        </main>
      </Layout>
    </HtmlClassNameProvider>
  );
}
