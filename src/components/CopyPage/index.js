/**
 * "Copy page" menu: one button that copies this page as Markdown, plus a
 * menu with other ways to get the page in plain text or into an AI chat.
 *
 * It uses the Markdown twin that the build already publishes for every
 * page (<route>/index.md; see AGENTS.md "Machine-readable content layer"),
 * so there is no second copy of the content to keep in sync.
 */
import React, {useCallback, useEffect, useId, useRef, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './styles.module.css';

function twinPath(pathname) {
  return `${pathname.endsWith('/') ? pathname : `${pathname}/`}index.md`;
}

async function fetchTwin(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

// Safari only allows a clipboard write that starts right away in the click,
// so hand it a promise of the text (ClipboardItem) instead of waiting first.
async function copyTwin(path) {
  if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
    const blob = fetchTwin(path).then((t) => new Blob([t], {type: 'text/plain'}));
    await navigator.clipboard.write([new ClipboardItem({'text/plain': blob})]);
    return;
  }
  await navigator.clipboard.writeText(await fetchTwin(path));
}

const Icon = {
  copy: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  ),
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

export default function CopyPage() {
  const {pathname} = useLocation();
  const {siteConfig} = useDocusaurusContext();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | copied | failed
  const rootRef = useRef(null);
  const menuId = useId();

  const mdPath = twinPath(pathname);
  const mdUrl = `${siteConfig.url}${mdPath}`;
  const prompt = encodeURIComponent(`Read ${mdUrl} so I can ask questions about it.`);

  const onCopy = useCallback(async () => {
    setOpen(false);
    try {
      await copyTwin(mdPath);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    setTimeout(() => setStatus('idle'), 2500);
  }, [mdPath]);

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

  const label = status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy failed' : 'Copy page';

  return (
    <div className={styles.root} ref={rootRef}>
      <div className={styles.split}>
        <button type="button" className={styles.main} onClick={onCopy} title="Copy this page as Markdown">
          {status === 'copied' ? Icon.check : Icon.copy}
          <span>{label}</span>
        </button>
        <button
          type="button"
          className={styles.toggle}
          aria-label="More ways to get this page"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((o) => !o)}>
          {Icon.chevron}
        </button>
      </div>
      <span className={styles.srOnly} aria-live="polite">
        {status === 'copied' ? 'Page copied as Markdown.' : status === 'failed' ? 'Could not copy the page.' : ''}
      </span>
      {open && (
        <div className={styles.menu} role="menu" id={menuId} onKeyDown={onMenuKey}>
          <button type="button" role="menuitem" className={styles.item} onClick={onCopy}>
            {Icon.copy}
            <span>
              <strong>Copy page</strong>
              <small>Copy as Markdown for AI tools</small>
            </span>
          </button>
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
