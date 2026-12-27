import React from 'react';
import styles from './styles.module.css';

// The migration at a glance: DITA in, convert and repair, Markdown in Git
// out. Same drawing as the Work card (dita-to-markdown-migration.webp), but
// drawn with the site's colors so that it follows light and dark mode. CSS
// shows the tall version on narrow screens, where the wide one is too small
// to read. The Markdown twin gets MIGRATION_DIAGRAM_MARKDOWN instead; see
// scripts/lib/pages.mjs. Keep them in sync.
const ALT =
  'Diagram: DITA publications are converted and repaired, then routed as Markdown files into several Git repositories.';

const LINE_WIDTHS = [144, 115, 144, 86, 122];

function Publications() {
  return (
    <>
      <rect className={styles.page} x="28" y="0" width="190" height="236" rx="6" opacity="0.5" />
      <rect className={styles.page} x="14" y="16" width="190" height="236" rx="6" opacity="0.75" />
      <rect className={styles.page} x="0" y="32" width="190" height="236" rx="6" />
      <text className={styles.code} x="23" y="86">{'<dita>'}</text>
      {LINE_WIDTHS.map((width, i) => (
        <rect key={i} className={styles.textLine} x="23" y={111 + i * 26} width={width} height="9" rx="4" />
      ))}
    </>
  );
}

function Check({cx, cy}) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <circle className={styles.check} r="78" />
      <path className={styles.tick} d="M-36 2l25 25 48-54" />
    </g>
  );
}

function Repo({x, y, width, height}) {
  return (
    <>
      <rect className={styles.repo} x={x} y={y} width={width} height={height} rx="8" />
      <text className={styles.repoText} x={x + width / 2} y={y + height / 2 + 9} textAnchor="middle">
        # guide.md
      </text>
    </>
  );
}

function Label({x, y, children}) {
  return (
    <text className={styles.label} x={x} y={y} textAnchor="middle">
      {children}
    </text>
  );
}

export default function MigrationDiagram() {
  return (
    <div className={styles.frame}>
      <svg className={styles.wide} viewBox="0 0 960 500" role="img" aria-label={ALT}>
        <g transform="translate(70 80)">
          <Publications />
        </g>
        <path
          className={styles.wire}
          d="M306 230H352M508 230H586M508 230C560 230 540 90 586 90M508 230C560 230 540 370 586 370M574 78l14 12-14 12M574 218l14 12-14 12M574 358l14 12-14 12"
        />
        <Check cx={430} cy={230} />
        {[38, 178, 318].map((y) => (
          <Repo key={y} x={600} y={y} width={290} height={104} />
        ))}
        <Label x={175} y={470}>DITA</Label>
        <Label x={430} y={470}>Convert, repair</Label>
        <Label x={745} y={470}>Markdown in Git</Label>
      </svg>
      <svg className={styles.tall} viewBox="0 0 640 984" role="img" aria-label={ALT}>
        <g transform="translate(211 24)">
          <Publications />
        </g>
        <Label x={320} y={340}>DITA</Label>
        <path
          className={styles.wire}
          d="M320 362V420M320 576V636M320 660V780M320 660C320 720 108 700 108 780M320 660C320 720 532 700 532 780M308 768l12 14 12-14M96 768l12 14 12-14M520 768l12 14 12-14"
        />
        <Check cx={320} cy={498} />
        <rect className={styles.labelGap} x="190" y="606" width="260" height="48" />
        <Label x={320} y={642}>Convert, repair</Label>
        {[8, 220, 432].map((x) => (
          <Repo key={x} x={x} y={796} width={200} height={104} />
        ))}
        <Label x={320} y={956}>Markdown in Git</Label>
      </svg>
    </div>
  );
}
