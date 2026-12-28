import React from 'react';
import shared from '../MigrationDiagram/styles.module.css';

// The skills library at a glance: one library, two plugins, every project.
// Uses the frame, colors, and wide/tall switch of MigrationDiagram.
const ALT =
  'Diagram: One shared library of skills is split into two plugins, docs and dev. Every project and agent installs the plugins from that one library.';

const LINE_WIDTHS = [144, 115, 144, 86];

function Library() {
  return (
    <>
      <rect className={shared.page} x="28" y="0" width="190" height="236" rx="6" opacity="0.5" />
      <rect className={shared.page} x="14" y="16" width="190" height="236" rx="6" opacity="0.75" />
      <rect className={shared.page} x="0" y="32" width="190" height="236" rx="6" />
      <text className={shared.code} x="23" y="86">SKILL.md</text>
      {LINE_WIDTHS.map((width, i) => (
        <rect key={i} className={shared.textLine} x="23" y={115 + i * 28} width={width} height="9" rx="4" />
      ))}
    </>
  );
}

function Plugin({x, y, width, name}) {
  return (
    <>
      <rect className={shared.repo} x={x} y={y} width={width} height="96" rx="8" />
      <text className={shared.repoText} x={x + width / 2} y={y + 58} textAnchor="middle">{name}</text>
    </>
  );
}

function Project({x, y, width}) {
  return (
    <>
      <rect className={shared.page} x={x} y={y} width={width} height="104" rx="8" />
      <text className={shared.code} x={x + width / 2} y={y + 61} textAnchor="middle">project</text>
    </>
  );
}

function Label({x, y, children}) {
  return <text className={shared.label} x={x} y={y} textAnchor="middle">{children}</text>;
}

export default function SkillsLibraryDiagram() {
  return (
    <div className={shared.frame}>
      <svg className={shared.wide} viewBox="0 0 960 500" role="img" aria-label={ALT}>
        <g transform="translate(40 96)"><Library /></g>
        <path
          className={shared.wire}
          d="M264 230C310 230 300 150 344 150M264 230C310 230 300 310 344 310M332 138l14 12-14 12M332 298l14 12-14 12M556 150C600 150 590 230 620 230M556 310C600 310 590 230 620 230M620 230H676M620 230C660 230 640 90 676 90M620 230C660 230 640 370 676 370M664 78l14 12-14 12M664 218l14 12-14 12M664 358l14 12-14 12"
        />
        <Plugin x={356} y={102} width={196} name="docs" />
        <Plugin x={356} y={262} width={196} name="dev" />
        {[38, 178, 318].map((y) => <Project key={y} x={690} y={y} width={230} />)}
        <Label x={150} y={470}>One library</Label>
        <Label x={454} y={470}>Two plugins</Label>
        <Label x={805} y={470}>Every project</Label>
      </svg>
      <svg className={shared.tall} viewBox="0 0 640 1000" role="img" aria-label={ALT}>
        <g transform="translate(211 24)"><Library /></g>
        <Label x={320} y={340}>One library</Label>
        <path
          className={shared.wire}
          d="M320 362C320 400 180 390 180 432M320 362C320 400 460 390 460 432M168 420l12 14 12-14M448 420l12 14 12-14M180 544C180 590 320 580 320 620M460 544C460 590 320 580 320 620M320 620V800M320 700C320 740 110 730 110 800M320 700C320 740 530 730 530 800M308 788l12 14 12-14M98 788l12 14 12-14M518 788l12 14 12-14"
        />
        <Plugin x={90} y={446} width={180} name="docs" />
        <Plugin x={370} y={446} width={180} name="dev" />
        <rect className={shared.labelGap} x="190" y="626" width="260" height="48" />
        <Label x={320} y={662}>Two plugins</Label>
        {[15, 225, 435].map((x) => <Project key={x} x={x} y={816} width={190} />)}
        <Label x={320} y={970}>Every project</Label>
      </svg>
    </div>
  );
}
