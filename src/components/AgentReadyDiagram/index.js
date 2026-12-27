import React from 'react';
import shared from '../MigrationDiagram/styles.module.css';
import styles from './styles.module.css';

// The framework at a glance: one Markdown source, the web page for people,
// and the files for AI agents that are made from that page. Same drawing as
// the Work card (agent-ready-docs-framework.webp), in the site's colors so
// that it follows light and dark mode. It uses the frame, colors, and
// wide/tall switch of MigrationDiagram. The Markdown twin gets
// AGENT_READY_DIAGRAM_MARKDOWN instead; see scripts/lib/pages.mjs. Keep them
// in sync.
const ALT =
  'Diagram: One Markdown source becomes a web page with a Use with AI button for people. The Markdown twin and llms.txt file for AI agents are generated from that page.';

function TextLines({x, y, widths}) {
  return widths.map((width, i) => (
    <rect key={i} className={shared.textLine} x={x} y={y + i * 32} width={width} height="10" rx="4" />
  ));
}

function Source() {
  return (
    <>
      <rect className={shared.page} width="180" height="250" rx="6" />
      <text className={shared.code} x="22" y="50"># Guide</text>
      <TextLines x={22} y={78} widths={[136, 108, 136, 86, 120]} />
    </>
  );
}

function WebPage() {
  return (
    <>
      <rect className={shared.page} width="330" height="250" rx="6" />
      <text className={styles.title} x="22" y="54">Guide</text>
      <rect className={shared.repo} x="142" y="20" width="168" height="48" rx="8" />
      <text className={styles.button} x="226" y="52" textAnchor="middle">Use with AI</text>
      <TextLines x={22} y={98} widths={[286, 230, 270, 180]} />
    </>
  );
}

function File({x, y, width, name}) {
  return (
    <>
      <rect className={shared.repo} x={x} y={y} width={width} height="104" rx="8" />
      <text className={shared.repoText} x={x + width / 2} y={y + 61} textAnchor="middle">{name}</text>
    </>
  );
}

function Label({x, y, children}) {
  return (
    <text className={shared.label} x={x} y={y} textAnchor="middle">{children}</text>
  );
}

export default function AgentReadyDiagram() {
  return (
    <div className={shared.frame}>
      <svg className={shared.wide} viewBox="0 0 960 370" role="img" aria-label={ALT}>
        <g transform="translate(30 30)"><Source /></g>
        <g transform="translate(320 30)"><WebPage /></g>
        <path
          className={shared.wire}
          d="M232 155H298M284 143l14 12-14 12M672 155H738M724 143l14 12-14 12"
        />
        <File x={760} y={40} width={170} name="guide.md" />
        <File x={760} y={166} width={170} name="llms.txt" />
        <Label x={120} y={334}>One source</Label>
        <Label x={485} y={334}>For people</Label>
        <Label x={845} y={334}>For AI agents</Label>
      </svg>
      <svg className={shared.tall} viewBox="0 0 420 990" role="img" aria-label={ALT}>
        <g transform="translate(120 10)"><Source /></g>
        <Label x={210} y={304}>One source</Label>
        <path
          className={shared.wire}
          d="M210 330V390M198 376l12 14 12-14M210 730V790M198 776l12 14 12-14"
        />
        <g transform="translate(45 410)"><WebPage /></g>
        <Label x={210} y={704}>For people</Label>
        <File x={30} y={812} width={170} name="guide.md" />
        <File x={220} y={812} width={170} name="llms.txt" />
        <Label x={210} y={962}>For AI agents</Label>
      </svg>
    </div>
  );
}
