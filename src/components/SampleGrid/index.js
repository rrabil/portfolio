import React from 'react';
import Link from '@docusaurus/Link';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7 17L17 7M17 7H9M17 7V15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fillOpacity="0"
      />
    </svg>
  );
}

// `page: true` marks a card for a page on this site: it opens in the same
// tab, and Docusaurus checks its link at build time. `internal: true` is for
// files such as PDFs, which open in a new tab like the external links do.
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

export default function SampleGrid({items}) {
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
            <h3>{item.title}</h3>
            {item.blurb && <p>{item.blurb}</p>}
            <span className={styles.cardRead}>
              {item.readLabel}
              {!item.page && <ExternalIcon />}
            </span>
          </div>
        </CardLink>
      ))}
    </div>
  );
}
