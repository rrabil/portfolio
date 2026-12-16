import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import styles from './index.module.css';

const samples = [
  {
    meta: 'Document360 Podcast',
    title: 'Why Aesthetics Matter in Technical Docs, with Richard Rabil',
    blurb: 'A conversation on how visual design and usability shape how documentation gets read.',
    href: 'https://document360.com/blog/why-aesthetics-matter-in-technical-docs-with-richard-oracle/',
    readLabel: 'Read the piece',
    thumb: '/img/samples/podcast-document360.webp',
  },
  {
    meta: 'A List Apart',
    title: 'Order Out of Chaos: Patterns of Organization for Writing on the Job',
    blurb: 'Reusable organizational patterns for professional writing in the workplace.',
    href: 'https://alistapart.com/article/order-out-of-chaos-patterns-of-organization-for-writing-on-the-job',
    readLabel: 'Read the piece',
    thumb: '/img/samples/alistapart-article.webp',
  },
  {
    meta: 'STC Intercom',
    title: 'Content Strategy in Action: Enabling Sales with Product Documentation',
    blurb: 'How documentation quality and structure became a sales enablement asset.',
    href: 'https://richardrabil.com/2023/12/21/my-article-from-stc-intercom-content-strategy-in-action-how-documentation-can-enable-sales/',
    readLabel: 'Read the piece',
    thumb: '/img/samples/stc-intercom-article.webp',
  },
  {
    meta: 'Overview Guide · Oracle Utilities Docs',
    title: 'Digital Self-Service - Energy Management',
    blurb: 'The complete guide to the Digital Self Service - Energy Management product experience, from bill comparisons to data trends to solar power usage.',
    href: 'https://docs.oracle.com/en/industries/utilities/digital-self-service/energy-management-overview/energy_use_view_residential.html',
    readLabel: 'Read the documentation',
    thumb: '/img/samples/dss-solar-bidirectional.webp',
  },
  {
    meta: 'User Guide · Oracle Utilities Docs',
    title: 'Analytics Visualization',
    blurb: 'How subject areas, measures, and attributes come together to build visualizations and inform business decisions.',
    href: 'https://docs.oracle.com/en/industries/utilities/opower-analytics-visualization/opower-av-user-guide/get-started-opower-av.html#GUID-46E22F9F-E5D5-41C6-829C-06803B7B0350',
    readLabel: 'Read the documentation',
    thumb: '/img/samples/av-user-guide.webp',
  },
  {
    meta: 'Technical Spec · Oracle Utilities Docs',
    title: 'Data Transfer Specifications',
    blurb: 'Documentation on transferring energy use data securely from utilities to Oracle in the right structure and format.',
    href: 'https://docs.oracle.com/en/industries/utilities/opower-platform/data-transfer/rates-data-file-specifications.html#GUID-0973077D-0779-414D-97AD-F687C19345DB',
    readLabel: 'Read the documentation',
    thumb: '/img/samples/data-transfer-spec.webp',
  },
];

const layers = [
  {
    name: 'Technical Communication',
    body: (
      <>
        I write docs that people read and use. I research complex products,
        organize what I learn, and present it so readers find the answer fast.
        I hold a master&apos;s degree in technical communication.
      </>
    ),
  },
  {
    name: 'Knowledge Architecture',
    body: (
      <>
        I design the structure under the docs: information architecture,
        content models, taxonomy, and metadata. I also set the governance rules
        that keep a knowledge system healthy as it grows. Good structure helps
        people find answers, and it helps AI agents retrieve them.
      </>
    ),
  },
  {
    name: 'Content Engineering',
    body: (
      <>
        I build the systems that create, check, and publish the docs. I work in
        docs-as-code: plain text in Git, with automated style and link checks
        before anything goes live. I also build AI workflows and agent skills.
        This site is a working example:{' '}
        <Link to="/how-i-built-this">see how I built it</Link>.
      </>
    ),
  },
];

// The five CI stages in .github/workflows/pages.yml. Link Check runs with
// fail: false, so it reports broken links but does not block a deploy.
const pipelineStages = [
  {name: 'Lint', tool: 'Vale', gate: true},
  {name: 'Link Check', tool: 'Lychee', gate: false},
  {name: 'Build', tool: 'Docusaurus', gate: true},
  {name: 'Content Checks', tool: 'Custom scripts', gate: true},
  {name: 'Deploy', tool: 'GitHub Pages', gate: true},
];

const LINKEDIN_URL = 'https://www.linkedin.com/in/rrabil/';

function CheckIcon({className}) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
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

function LinkedInLogo({size = 18}) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
  );
}

export default function Home() {
  const {withBaseUrl} = useBaseUrlUtils();
  return (
    <Layout
      title="Richard Rabil"
      description="Principal Technical Writer · Knowledge Architecture · Content Engineering">
      <main className={styles.wrap}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>
            Principal Technical Writer · Knowledge Architecture · Content Engineering
          </p>
          <h1 className={styles.heroHeadline}>
            Delivering useful technical knowledge at scale—for humans and agents.
          </h1>
          <p className={styles.subhead}>
            Hi, I'm Richard. I bring 20+ years of experience creating product and engineering documentation for SaaS and enterprise software.
          </p>
          <div className={styles.ctaRow}>
            <Link className={styles.btnPrimary} to="/docs/portfolio/samples">
              View My Work
              <svg
                className={styles.btnIcon}
                viewBox="0 0 24 24"
                width="14"
                height="14"
                aria-hidden="true">
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14M13 6l6 6-6 6"
                />
              </svg>
            </Link>
            <Link className={styles.btnGhost} to="/resume">
              View My Resume
            </Link>
            <a
              className={styles.btnGhost}
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer">
              Contact Me on LinkedIn
            </a>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Three Practices</p>
            <h2>What I do.</h2>
          </div>
          <div className={styles.practiceWrap}>
            <svg
              className={styles.venn}
              viewBox="20 10 320 310"
              role="img"
              aria-label="Three overlapping circles: Technical Communication, Knowledge Architecture, and Content Engineering. My work sits where all three meet.">
              <circle className={styles.vennCircle} cx="180" cy="115" r="100" />
              <circle className={styles.vennCircle} cx="128" cy="205" r="100" />
              <circle className={styles.vennCircle} cx="232" cy="205" r="100" />
              <text className={styles.vennLabel} x="180" y="58" textAnchor="middle">
                <tspan x="180">Technical</tspan>
                <tspan x="180" dy="18">Communication</tspan>
              </text>
              <text className={styles.vennLabel} x="102" y="252" textAnchor="middle">
                <tspan x="102">Knowledge</tspan>
                <tspan x="102" dy="18">Architecture</tspan>
              </text>
              <text className={styles.vennLabel} x="258" y="252" textAnchor="middle">
                <tspan x="258">Content</tspan>
                <tspan x="258" dy="18">Engineering</tspan>
              </text>
              <text className={styles.vennCenter} x="180" y="170" textAnchor="middle">
                <tspan x="180">Docs that</tspan>
                <tspan x="180" dy="15">work</tspan>
              </text>
            </svg>
            <ul className={styles.practiceList}>
              {layers.map((layer) => (
                <li className={styles.practice} key={layer.name}>
                  <h3>{layer.name}</h3>
                  <p>{layer.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <Link className={styles.sectionLink} to="/about">
            More About Me →
          </Link>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Selected Work</p>
            <h2>A sampling of things I've shipped.</h2>
          </div>
          <div className={styles.cardRow}>
            {samples.map((sample) => (
              <a
                className={`${styles.card} ${sample.thumb ? styles.cardWithThumb : ''}`}
                href={sample.internal ? withBaseUrl(sample.href) : sample.href}
                target="_blank"
                rel="noopener noreferrer"
                key={sample.title}>
                {sample.thumb && (
                  <img
                    className={styles.cardThumb}
                    src={withBaseUrl(sample.thumb)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <div className={styles.cardBody}>
                  <span className={styles.cardMeta}>{sample.meta}</span>
                  <h3>{sample.title}</h3>
                  <p>{sample.blurb}</p>
                  <span className={styles.cardRead}>
                    {sample.readLabel}
                    <svg
                      className={styles.externalIcon}
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M7 17L17 7M17 7H9M17 7V15"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                      />
                    </svg>
                  </span>
                </div>
              </a>
            ))}
          </div>
          <Link className={styles.sectionLink} to="/docs/portfolio/samples">
            View More Samples →
          </Link>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>What Is This Site?</p>
            <h2>Not a metaphor.</h2>
          </div>
          <p className={styles.flowLede}>
            One Markdown source goes through a gated pipeline. Out come two
            versions of every page: one for people, one for AI agents.
          </p>
          <div className={styles.flow}>
            <div className={styles.flowBox}>
              <svg
                className={styles.flowDocIcon}
                viewBox="0 0 40 48"
                width="34"
                height="40"
                aria-hidden="true">
                <path d="M4 2h22l10 10v34H4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M26 2v10h10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M10 22h20M10 29h20M10 36h13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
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
                    className={stage.gate ? undefined : styles.flowStepReport}>
                    <CheckIcon className={styles.flowCheck} />
                    <span className={styles.flowStepName}>{stage.name}</span>
                    <span className={styles.flowStepTool}>{stage.tool}</span>
                  </li>
                ))}
              </ol>
              <p className={styles.flowNote}>
                Each step must pass before the next one runs. Link Check is
                the exception: it reports broken links but doesn&apos;t stop
                the deploy.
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
          <Link className={styles.sectionLink} to="/how-i-built-this">
            Learn more →
          </Link>
        </section>

        <section className={styles.section}>
          <div className={styles.contactPanel}>
            <div>
              <p className={styles.eyebrow}>Want to Get in Touch?</p>
              <h2 className={styles.contactHead}>Contact me on LinkedIn.</h2>
              <p className={styles.contactText}>
                Send me a message or connect with me there.
              </p>
            </div>
            <div className={styles.contactButtons}>
              <a
                className={styles.btnLinkedIn}
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer">
                <LinkedInLogo size={20} />
                Connect on LinkedIn
              </a>
              <Link className={styles.btnGhost} to="/resume">
                View My Resume
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
