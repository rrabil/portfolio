/**
 * The layout of a project story: a band in the color of its Work section
 * (with the path back, the title, and the card's picture), a few key numbers,
 * the text, and a link to the next story.
 *
 * The section, picture, and next story come from the story's card in
 * SampleGrid/data.js. The front matter gives the rest: `sidebar_label` is the
 * short name in the path, and `facts` is the list of key numbers.
 */
import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import DocItemFooter from '@theme/DocItem/Footer';
import Arrow from '../Arrow';
import PageTitle, {TitleInBandContext} from '../PageTitle';
import Rail from '../Rail';
import Picture from '../SampleGrid/Picture';
import keepHyphenatedWords from '../keepHyphenatedWords';
import {PRACTICES} from '../practices';
import styles from './styles.module.css';

const SECTION_LINKS = PRACTICES.map(({id, name, anchor}) => ({
  label: name,
  to: `/work/#${anchor}`,
  practice: id,
}));

function Path({practice, name}) {
  return (
    <nav className={styles.path} aria-label="Breadcrumb">
      <ol>
        <li><Link to="/work/">Work</Link></li>
        <li><Link to={`/work/#${practice.anchor}`}>{practice.name}</Link></li>
        <li aria-current="page">{name}</li>
      </ol>
    </nav>
  );
}

function NextStory({card, practice}) {
  return (
    <Link className={styles.next} to={card.href} data-practice={practice.id}>
      <span className={styles.nextText}>
        <span className={styles.nextLabel}>Next story</span>
        <span className={styles.nextTitle}>{keepHyphenatedWords(card.title)}</span>
        <span className={styles.nextMore}>Read more <Arrow /></span>
      </span>
      <Picture src={card.thumb} fullColor={card.fullColor} />
    </Link>
  );
}

export default function Story({story: {card, practice, next}, children}) {
  const {metadata, frontMatter} = useDoc();
  const {facts = []} = frontMatter;
  return (
    <HtmlClassNameProvider className={`band-${practice.id}`}>
      <div data-practice={practice.id}>
        <header className={styles.band}>
          <Path practice={practice} name={frontMatter.sidebar_label ?? metadata.title} />
          <div className={styles.hero}>
            <div className={styles.heroText}>
              <PageTitle>{metadata.title}</PageTitle>
              <p>{metadata.description}</p>
            </div>
            <Picture className={styles.heroPicture} src={card.thumb} fullColor={card.fullColor} />
          </div>
        </header>
        <div className={styles.columns}>
          <Rail className={styles.sections} title="Work sections" links={SECTION_LINKS} />
          <div className={styles.main}>
            {facts.length > 0 && (
              <dl className={styles.facts}>
                {facts.map(({value, label}) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <article className={clsx('prose', styles.text)}>
              <TitleInBandContext.Provider value>{children}</TitleInBandContext.Provider>
            </article>
            <DocItemFooter />
            <NextStory {...next} />
          </div>
        </div>
      </div>
    </HtmlClassNameProvider>
  );
}
