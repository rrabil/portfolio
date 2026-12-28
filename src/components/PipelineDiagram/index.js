import React from "react";
import styles from "./styles.module.css";

// The six steps of the Docs That Work kit's shared pipeline, which
// .github/workflows/pages.yml calls. A step with gate: false reports problems
// but does not block a deploy.
const pipelineStages = [
  { name: "Lint", tool: "Vale", gate: true },
  { name: "Link Check", tool: "Lychee", gate: false },
  { name: "Build", tool: "Docusaurus", gate: true },
  { name: "Content Checks", tool: "Custom scripts", gate: true },
  { name: "Agent Score", tool: "AFDocs", gate: false },
  { name: "Deploy", tool: "GitHub Pages", gate: true },
];

function CheckIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="14"
      height="14"
      aria-hidden="true"
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 12.5l4.5 4.5L19 7.5"
      />
    </svg>
  );
}

// The site's own pipeline as a diagram: source, gated steps, two outputs.
// Used on the home page (src/pages/index.js) and on How I Built This.
// The Markdown twin of How I Built This gets a plain list instead; see
// PIPELINE_DIAGRAM_MARKDOWN in scripts/lib/pages.mjs. Keep them in sync.
export default function PipelineDiagram() {
  return (
    <div className={styles.frame}>
      <div className={styles.diagram}>
        <div className={styles.flowBox}>
          <svg
            className={styles.flowDocIcon}
            viewBox="0 0 40 48"
            width="34"
            height="40"
            aria-hidden="true"
          >
            <path
              d="M4 2h22l10 10v34H4z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M26 2v10h10"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M10 22h20M10 29h20M10 36h13"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <h3>Markdown in Git</h3>
          <p>Plain text. Every change is a commit.</p>
        </div>

        <div className={styles.flowWire} aria-hidden="true" />

        <div className={styles.flowPipe}>
          <p className={styles.flowLabel}>Gated pipeline</p>
          <ol className={styles.flowSteps}>
            {pipelineStages.map((stage) => (
              <li
                key={stage.name}
                className={stage.gate ? undefined : styles.flowStepReport}
              >
                <CheckIcon className={styles.flowCheck} />
                <span className={styles.flowStepName}>{stage.name}</span>
                <span className={styles.flowStepTool}>{stage.tool}</span>
              </li>
            ))}
          </ol>
          <p className={styles.flowNote}>
            Lint, Build, and Content Checks must pass before the deploy. Link
            Check and Agent Score report problems but don&apos;t stop it.
          </p>
        </div>

        <div className={styles.flowFork} aria-hidden="true">
          <svg viewBox="0 0 60 200" preserveAspectRatio="none">
            <path d="M0 100 C 30 100, 30 40, 60 40" />
            <path d="M0 100 C 30 100, 30 160, 60 160" />
          </svg>
        </div>

        <div className={styles.flowOuts}>
          <div className={styles.flowBox}>
            <p className={styles.flowLabel}>For people</p>
            <h3>Web page</h3>
            <p>Designed for reading in a browser.</p>
          </div>
          <div className={styles.flowBox}>
            <p className={styles.flowLabel}>For agents</p>
            <h3>
              Markdown twin + <code>llms.txt</code>
            </h3>
            <p>Clean source that an AI agent reads without scraping.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
