/**
 * The floating menu beside a long page. It stays in view while the page
 * scrolls. On a phone or tablet it becomes a row of links above the content.
 * A link with a `practice` gets that section's color dot.
 */
import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export default function Rail({title, links, className}) {
  return (
    <nav className={clsx(styles.rail, className)} aria-label={title}>
      <p className={styles.title}>{title}</p>
      {links.map(({label, to, practice, current}) => (
        <Link
          key={to}
          className={styles.link}
          to={to}
          data-practice={practice}
          aria-current={current ? 'true' : undefined}>
          {practice && <span className={styles.dot} />}
          {label}
        </Link>
      ))}
    </nav>
  );
}

/** The top-level headings of a page, as Rail links. */
export const headingLinks = (toc) =>
  toc.filter(({level}) => level === 2).map(({id, value}) => ({to: `#${id}`, label: value.replace(/<[^>]+>/g, '')}));
