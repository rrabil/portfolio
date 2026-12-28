import React from 'react';
import Link from '@docusaurus/Link';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import ExternalIcon from '../ExternalIcon';
import keepHyphenatedWords from '../keepHyphenatedWords';
import styles from './styles.module.css';

// The sideways arrow on "Read more": the link stays on this site.
function ForwardIcon() {
  return (
    <svg className={styles.forwardIcon} viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path
        d="M4 12H20M20 12L14 6M20 12L14 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// `page: true` marks a card for a story page on this site: its link always
// says "Read more", it opens in the same tab, and Docusaurus checks its link
// at build time. `internal: true` is for files such as PDFs, which open in a
// new tab like the external links do.
function CardLink({item, children}) {
  const {withBaseUrl} = useBaseUrlUtils();
  const className = `${styles.card} ${styles.cardWithThumb}`;
  if (item.page) {
    return (
      <Link className={className} to={item.href}>
        {children}
      </Link>
    );
  }
  return (
    <a
      className={className}
      href={item.internal ? withBaseUrl(item.href) : item.href}
      target="_blank"
      rel="noopener noreferrer">
      {children}
    </a>
  );
}

// `headingLevel` is the level of the card titles. Use 4 when the grid sits
// under a subheading (###), so the page outline stays in order.
export default function SampleGrid({items, headingLevel = 3}) {
  const CardTitle = `h${headingLevel}`;
  const {withBaseUrl} = useBaseUrlUtils();
  return (
    <div className={styles.cardRow}>
      {items.map((item) => (
        <CardLink item={item} key={item.title}>
          {item.thumb ? (
            <img
              className={styles.cardThumb}
              src={withBaseUrl(item.thumb)}
              alt=""
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className={`${styles.cardThumb} ${styles.placeholder}`} />
          )}
          <div className={styles.cardBody}>
            <span className={styles.cardMeta}>{item.meta}</span>
            <CardTitle>{keepHyphenatedWords(item.title)}</CardTitle>
            {item.blurb && <p>{item.blurb}</p>}
            <span className={styles.cardRead}>
              {item.page ? 'Read more' : item.readLabel}
              {item.page ? <ForwardIcon /> : <ExternalIcon />}
            </span>
          </div>
        </CardLink>
      ))}
    </div>
  );
}
