import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import Arrow from '../Arrow';
import keepHyphenatedWords from '../keepHyphenatedWords';
import Picture from './Picture';
import styles from './styles.module.css';

// `page: true` marks a card for a story page on this site: it opens in
// the same tab, and Docusaurus checks its link at build time. `internal: true`
// is for files such as PDFs, which open in a new tab like the external links do.
function CardLink({item, className, ...props}) {
  const {withBaseUrl} = useBaseUrlUtils();
  if (item.page) {
    return <Link className={clsx(styles.card, className)} to={item.href} {...props} />;
  }
  return (
    <a
      className={clsx(styles.card, className)}
      href={item.internal ? withBaseUrl(item.href) : item.href}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  );
}

/**
 * A small picture beside the title. `describe` adds the description
 * and the link text under it: "Read more" for a story page, or the card's
 * `linkText` for a link that opens a new tab.
 * `practice` sets the color, if the row is not in a section.
 */
export function SampleRow({item, practice, describe, CardTitle = 'h3', className}) {
  return (
    <CardLink item={item} className={clsx(styles.row, className)} data-practice={practice}>
      <Picture src={item.thumb} />
      <span className={styles.text}>
        <span className={styles.meta}>{item.meta}</span>
        <CardTitle>{keepHyphenatedWords(item.title)}</CardTitle>
        {describe && (
          <>
            <span className={styles.blurb}>{item.blurb}</span>
            <span className={styles.more}>
              {item.page ? 'Read more' : item.linkText}
              <Arrow direction={item.page ? 'forward' : 'out'} />
            </span>
          </>
        )}
      </span>
    </CardLink>
  );
}

/**
 * The cards of one section or group, as rows with a small picture.
 *
 * `layout` sets what each row shows:
 *   detail  a larger picture, a short description, and the link text (the default)
 *   list    only the type and the title, for a long list
 * A phone doesn't show the description.
 *
 * `headingLevel` is the level of the card titles. Use 4 when the grid sits
 * under a subheading (###), so the page outline stays in order.
 */
export default function SampleGrid({items, layout = 'detail', headingLevel = 3}) {
  return (
    <div className={clsx(styles.list, layout === 'detail' && styles.detail)}>
      {items.map((item) => (
        <SampleRow key={item.title} item={item} describe={layout === 'detail'} CardTitle={`h${headingLevel}`} />
      ))}
    </div>
  );
}
