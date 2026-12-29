import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Arrow from '@site/src/components/Arrow';
import PipelineDiagram from '@site/src/components/PipelineDiagram';
import {SampleRow} from '@site/src/components/SampleGrid';
import {productDocs, developerDocs, iaKm, aiKnowledge, careerCraft} from '@site/src/components/SampleGrid/data';
import {PRACTICES} from '@site/src/components/practices';
import styles from './index.module.css';

// The cards under "A sampling of things I've shipped", from the Work page's
// lists. If you change either one, change home.md too.
// The list fills two columns, left to right, so the first two share the top row.
const selected = [
  ...developerDocs.slice(0, 1).map((item) => ({item, practice: 'tc'})),
  ...aiKnowledge.slice(0, 3).map((item) => ({item, practice: 'ce'})),
  ...productDocs.slice(0, 3).map((item) => ({item, practice: 'tc'})),
  ...developerDocs.slice(1, 3).map((item) => ({item, practice: 'tc'})),
  ...[iaKm[0], iaKm[2]].map((item) => ({item, practice: 'ka'})),
  ...careerCraft.slice(0, 1).map((item) => ({item, practice: 'cc'})),
];

// What each practice means, in the first person. The names come from practices.js.
const practiceText = [
  {
    id: 'tc',
    body: (
      <>
        I write docs that people read and use. I research complex products,
        organize what I learn, and present it so readers find the answer fast.
        I hold a master&apos;s degree in technical communication.
      </>
    ),
  },
  {
    id: 'ka',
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
    id: 'ce',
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

const LINKEDIN_URL = 'https://www.linkedin.com/in/rrabil/';

function LinkedInButton({className, children}) {
  return (
    <a className={clsx(styles.btn, className)} href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
      {children}
      <Arrow direction="out" />
    </a>
  );
}

function MoreLink({to, children}) {
  return (
    <Link className={styles.more} to={to}>
      {children}
      <Arrow />
    </Link>
  );
}

// The page has this twice, and CSS shows one: beside the headline on a computer,
// and under "What I do" on a tablet or phone, where the heading explains it.
function Venn({className}) {
  return (
    <svg
      className={clsx(styles.venn, className)}
      viewBox="24 11 312 298"
      role="img"
      aria-label="Three overlapping circles: Technical Communication, Knowledge Architecture, and Content Engineering. My work sits where all three meet.">
      <circle data-practice="tc" cx="180" cy="115" r="102" />
      <circle data-practice="ka" cx="128" cy="205" r="102" />
      <circle data-practice="ce" cx="232" cy="205" r="102" />
      <text data-practice="tc" y="56">
        <tspan x="180">Technical</tspan>
        <tspan x="180" dy="18">Communication</tspan>
      </text>
      <text data-practice="ka" y="212">
        <tspan x="84">Knowledge</tspan>
        <tspan x="84" dy="18">Architecture</tspan>
      </text>
      <text data-practice="ce" y="212">
        <tspan x="276">Content</tspan>
        <tspan x="276" dy="18">Engineering</tspan>
      </text>
      <text className={styles.vennCenter} y="172">
        <tspan x="180">Docs that</tspan>
        <tspan x="180" dy="20">work</tspan>
      </text>
    </svg>
  );
}

function PracticeCard({id, body}) {
  const {name, anchor, items} = PRACTICES.find((practice) => practice.id === id);
  return (
    <div className={styles.practice} data-practice={id}>
      <h3>{name}</h3>
      <p>{body}</p>
      <Link className={styles.practiceLink} to={`/work/#${anchor}`}>
        See {items.length} pieces
        <Arrow />
      </Link>
    </div>
  );
}

export default function Home() {
  return (
    <Layout
      title="Richard Rabil"
      description="Principal Technical Writer · Knowledge Architecture · Content Engineering">
      <main>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.headline}>
              Principal Technical Writer · Knowledge Architecture · Content Engineering
            </p>
            <h1>Delivering useful technical knowledge at scale—for humans and agents.</h1>
            <p className={styles.subhead}>
              Hi, I'm Richard. I bring 20+ years of experience creating product and engineering documentation for SaaS and enterprise software.
            </p>
            <div className={styles.buttons}>
              <Link className={clsx(styles.btn, styles.btnPrimary)} to="/work">
                View My Work
                <Arrow />
              </Link>
              <Link className={clsx(styles.btn, styles.heroResume)} to="/resume">
                View My Resume
                <Arrow />
              </Link>
              <LinkedInButton>Contact Me on LinkedIn</LinkedInButton>
            </div>
          </div>
          <Venn className={styles.vennHero} />
        </section>

        <section className={styles.section}>
          <div className={styles.practicesHead}>
            <h2>What I do.</h2>
            <p>
              My work falls into three interconnected practices: technical communication, knowledge
              architecture, and content engineering. <MoreLink to="/about">More about me</MoreLink>
            </p>
          </div>
          <Venn className={styles.vennSection} />
          <div className={styles.practices}>
            {practiceText.map((practice) => (
              <PracticeCard key={practice.id} {...practice} />
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>A sampling of things I've shipped.</h2>
            <MoreLink to="/work">View all my work</MoreLink>
          </div>
          <div className={styles.samples}>
            {selected.map(({item, practice}) => (
              <SampleRow key={item.title} className={styles.sample} item={item} practice={practice} />
            ))}
          </div>
        </section>

        <section className={styles.built} data-practice="ce">
          <div className={styles.sectionHead}>
            <h2>How I built this site.</h2>
            <div className={styles.builtText}>
              <p>
                I maintain source Markdown files that go through a gated pipeline. The end result is two
                versions of every page: one for people and one for AI agents.
              </p>
              <MoreLink to="/how-i-built-this">See how I built this</MoreLink>
            </div>
          </div>
          <div className={styles.diagram}>
            <PipelineDiagram />
          </div>
        </section>

        <section className={styles.contact}>
          <div>
            <h2>Contact me on LinkedIn.</h2>
            <p>Send me a message or connect with me there.</p>
          </div>
          <div className={styles.buttons}>
            <LinkedInButton className={styles.btnLight}>Connect on LinkedIn</LinkedInButton>
            <Link className={styles.btn} to="/resume">
              View My Resume
              <Arrow />
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
