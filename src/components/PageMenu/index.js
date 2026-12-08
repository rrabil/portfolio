/**
 * Page menu: one button that opens this page's Markdown version, plus a
 * menu that also opens the page in an AI chat (Claude or ChatGPT).
 * There is deliberately no "copy to clipboard" action (Richard's choice,
 * 2026-12-08): the Markdown is public, but the site doesn't invite
 * one-click copying of the writing.
 *
 * It uses the Markdown twin that the build already publishes for every
 * page (<route>/index.md; see AGENTS.md "Machine-readable content layer"),
 * so there is no second copy of the content to keep in sync.
 */
import React, {useEffect, useId, useRef, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './styles.module.css';

function twinPath(pathname) {
  return `${pathname.endsWith('/') ? pathname : `${pathname}/`}index.md`;
}

const Icon = {
  chevron: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 10l5 5 5-5" />
    </svg>
  ),
  markdown: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="2" />
      <path d="M6 15V9l2.5 3L11 9v6M15.5 9v6M13.5 13l2 2 2-2" />
    </svg>
  ),
  chat: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5.5h16v10H9l-5 4z" />
    </svg>
  ),
  external: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.externalIcon}>
      <path d="M14 4h6v6M20 4l-9 9M18 14v5H5V6h5" />
    </svg>
  ),
};

export default function PageMenu() {
  const {pathname} = useLocation();
  const {siteConfig} = useDocusaurusContext();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const menuId = useId();

  const mdPath = twinPath(pathname);
  const mdUrl = `${siteConfig.url}${mdPath}`;
  const prompt = encodeURIComponent(`Read ${mdUrl} so I can ask questions about it.`);

  // Close the menu on Escape or a click outside it.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        rootRef.current?.querySelector('[aria-haspopup]')?.focus();
      }
    };
    const onClick = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  // Move focus into the menu when it opens; arrow keys move between items.
  useEffect(() => {
    if (open) rootRef.current?.querySelector('[role="menuitem"]')?.focus();
  }, [open]);
  const onMenuKey = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const items = [...rootRef.current.querySelectorAll('[role="menuitem"]')];
    const i = items.indexOf(document.activeElement);
    const next = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
    items[next].focus();
  };

  return (
    <div className={styles.root} ref={rootRef}>
      <div className={styles.split}>
        <a className={styles.main} href={mdPath} target="_blank" rel="noopener" title="Open this page as plain-text Markdown">
          {Icon.markdown}
          <span>View as Markdown</span>
        </a>
        <button
          type="button"
          className={styles.toggle}
          aria-label="More ways to read this page"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((o) => !o)}>
          {Icon.chevron}
        </button>
      </div>
      {open && (
        <div className={styles.menu} role="menu" id={menuId} onKeyDown={onMenuKey}>
          <a role="menuitem" className={styles.item} href={mdPath} target="_blank" rel="noopener" onClick={() => setOpen(false)}>
            {Icon.markdown}
            <span>
              <strong>View as Markdown {Icon.external}</strong>
              <small>Open this page as plain text</small>
            </span>
          </a>
          <a
            role="menuitem"
            className={styles.item}
            href={`https://claude.ai/new?q=${prompt}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}>
            {Icon.chat}
            <span>
              <strong>Open in Claude {Icon.external}</strong>
              <small>Ask questions about this page</small>
            </span>
          </a>
          <a
            role="menuitem"
            className={styles.item}
            href={`https://chatgpt.com/?hints=search&q=${prompt}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}>
            {Icon.chat}
            <span>
              <strong>Open in ChatGPT {Icon.external}</strong>
              <small>Ask questions about this page</small>
            </span>
          </a>
        </div>
      )}
    </div>
  );
}
