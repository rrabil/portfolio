/**
 * "View as Markdown" button beside the page title: opens this page's
 * Markdown twin (<route>/index.md; see AGENTS.md "Machine-readable content
 * layer") in a new tab, so there is no second copy of the content.
 *
 * Kept to one button on purpose (Richard's choice, 2026-12-08): no
 * one-click "Copy page" and no "Open in Claude/ChatGPT" links on this site.
 * Those may suit his longer technical samples elsewhere.
 */
import React from 'react';
import {useLocation} from '@docusaurus/router';
import styles from './styles.module.css';

function twinPath(pathname) {
  return `${pathname.endsWith('/') ? pathname : `${pathname}/`}index.md`;
}

export default function PageMenu() {
  const {pathname} = useLocation();
  return (
    <div className={styles.root}>
      <a className={styles.link} href={twinPath(pathname)} target="_blank" rel="noopener" title="Open this page as plain-text Markdown">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="5.5" width="19" height="13" rx="2" />
          <path d="M6 15V9l2.5 3L11 9v6M15.5 9v6M13.5 13l2 2 2-2" />
        </svg>
        <span>View as Markdown</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.externalIcon}>
          <path d="M14 4h6v6M20 4l-9 9M18 14v5H5V6h5" />
        </svg>
        <span className={styles.srOnly}> (opens in a new tab)</span>
      </a>
    </div>
  );
}
