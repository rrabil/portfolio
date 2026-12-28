import React from 'react';
import shared from '../MigrationDiagram/styles.module.css';

// The kit at a glance: one blueprint, one shared pipeline, every site.
// Uses the frame, colors, and wide/tall switch of MigrationDiagram.
const ALT =
  'Diagram: The kit is a blueprint that builds each new site. Every site calls one shared pipeline that checks style, checks links, builds the site, and runs the agent checks.';

const STEPS = ['Style', 'Links', 'Build', 'Agent checks'];

function Blueprint() {
  return (
    <>
      <rect className={shared.page} width="190" height="236" rx="6" />
      {[40, 80, 120, 160, 200].map((y) => (
        <rect key={y} className={shared.textLine} x="14" y={y} width="162" height="2" opacity="0.6" />
      ))}
      {[38, 76, 114, 152].map((x) => (
        <rect key={x} className={shared.textLine} x={x} y="14" width="2" height="208" opacity="0.6" />
      ))}
      <rect className={shared.repo} x="40" y="70" width="110" height="96" rx="6" />
      <text className={shared.repoText} x="95" y="128" textAnchor="middle">kit</text>
    </>
  );
}

function Pipeline({width = 250}) {
  return (
    <>
      <rect className={shared.page} width={width} height="300" rx="6" />
      {STEPS.map((step, i) => (
        <g key={step} transform={`translate(36 ${48 + i * 68})`}>
          <circle className={shared.check} r="20" style={{strokeWidth: 4}} />
          <path className={shared.tick} d="M-9 1l6 6 12-13" style={{strokeWidth: 5}} />
          <text className={shared.label} x="34" y="9" style={{fontSize: 24}}>{step}</text>
        </g>
      ))}
    </>
  );
}

function Site({x, y, width}) {
  return (
    <>
      <rect className={shared.repo} x={x} y={y} width={width} height="104" rx="8" />
      <text className={shared.repoText} x={x + width / 2} y={y + 61} textAnchor="middle">docs site</text>
    </>
  );
}

function Label({x, y, children}) {
  return <text className={shared.label} x={x} y={y} textAnchor="middle">{children}</text>;
}

export default function KitDiagram() {
  return (
    <div className={shared.frame}>
      <svg className={shared.wide} viewBox="0 0 960 500" role="img" aria-label={ALT}>
        <g transform="translate(40 112)"><Blueprint /></g>
        <g transform="translate(345 80)"><Pipeline /></g>
        <path
          className={shared.wire}
          d="M246 230H339M327 218l14 12-14 12M601 230H636M601 230C640 230 620 90 650 90M601 230C640 230 620 370 650 370M601 230H650M638 78l14 12-14 12M638 218l14 12-14 12M638 358l14 12-14 12"
        />
        {[38, 178, 318].map((y) => <Site key={y} x={664} y={y} width={256} />)}
        <Label x={135} y={470}>Blueprint</Label>
        <Label x={470} y={470}>Shared pipeline</Label>
        <Label x={792} y={470}>Every site</Label>
      </svg>
      <svg className={shared.tall} viewBox="0 0 640 1060" role="img" aria-label={ALT}>
        <g transform="translate(225 24)"><Blueprint /></g>
        <Label x={320} y={300}>Blueprint</Label>
        <path className={shared.wire} d="M320 320V366M308 354l12 14 12-14" />
        <g transform="translate(195 380)"><Pipeline /></g>
        <path
          className={shared.wire}
          d="M320 760V860M320 760C320 800 110 790 110 860M320 760C320 800 530 790 530 860M308 848l12 14 12-14M98 848l12 14 12-14M518 848l12 14 12-14"
        />
        <rect className={shared.labelGap} x="170" y="702" width="300" height="48" />
        <Label x={320} y={738}>Shared pipeline</Label>
        {[15, 225, 435].map((x) => <Site key={x} x={x} y={876} width={190} />)}
        <Label x={320} y={1030}>Every site</Label>
      </svg>
    </div>
  );
}
