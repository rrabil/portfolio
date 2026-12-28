/**
 * Topic chips beside the text of a project story, in up to two groups:
 * skills and tools. Pass each group as a comma-separated string:
 *
 *   <WorkTags skills="Content engineering, Agent-ready docs" tools="Markdown" />
 *
 * If the documentation is public, add its address as docs="https://example.com". That
 * adds a third group with a "Read the documentation" link.
 *
 * The chips are plain labels, not links. The Markdown twin gets the same
 * labels as a list (stripMdxForTwin in scripts/lib/pages.mjs).
 */
import React from 'react';
import Arrow from '../Arrow';
import styles from './styles.module.css';

function Row({label, tags}) {
  if (!tags) return null;
  return (
    <div>
      <span className={styles.label}>{label}</span>
      <ul className={styles.chips} aria-label={label}>
        {tags.split(',').map((tag) => (
          <li key={tag} className={styles.chip}>{tag.trim()}</li>
        ))}
      </ul>
    </div>
  );
}

export default function WorkTags({skills, tools, docs}) {
  return (
    <div className={styles.tags}>
      <Row label="Skills" tags={skills} />
      <Row label="Tools" tags={tools} />
      {docs && (
        <div>
          <span className={styles.label}>Docs</span>
          <a className={styles.docs} href={docs} target="_blank" rel="noopener noreferrer">
            Read the documentation
            <Arrow direction="out" />
          </a>
        </div>
      )}
    </div>
  );
}
