/**
 * The sections of the Work page, with two tools beside them: a menu that
 * follows the reader down the page ("On this page"), and a filter. On a phone
 * or tablet only the filter shows, above the sections.
 */
import React, {useEffect, useRef, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import Rail from '../Rail';
import {PRACTICES} from '../practices';
import {setFilter, useFilter} from './store';
import styles from './styles.module.css';

const CHOICES = PRACTICES.flatMap(({id: practice, groups}) =>
  groups.map(({id, label, items}) => ({id, label, practice, count: items.length}))
);
const TOTAL = CHOICES.reduce((sum, {count}) => sum + count, 0);

// How far below the top of the window a section's heading can be when the
// menu starts to mark that section as the current one.
const READING_LINE = 260;

/** The section that the reader is in now. */
function useCurrentSection() {
  const [current, setCurrent] = useState(PRACTICES[0].id);
  useEffect(() => {
    const update = () => {
      const started = PRACTICES.filter(
        ({anchor}) => document.getElementById(anchor)?.getBoundingClientRect().top < READING_LINE
      );
      setCurrent((started.at(-1) ?? PRACTICES[0]).id);
    };
    update();
    window.addEventListener('scroll', update, {passive: true});
    return () => window.removeEventListener('scroll', update);
  }, []);
  return current;
}

function OnThisPage({selected}) {
  const reading = useCurrentSection();
  const current = CHOICES.find(({id}) => id === selected)?.practice ?? reading;
  return (
    <Rail
      className={styles.menu}
      title="On this page"
      links={PRACTICES.map(({id, name, anchor}) => ({
        label: name,
        to: `#${anchor}`,
        practice: id,
        current: id === current,
      }))}
    />
  );
}

function Filter({selected, onPick}) {
  return (
    <div className={styles.filter} role="group" aria-labelledby="work-filter">
      <p className={styles.filterTitle} id="work-filter">Filter</p>
      <div className={styles.choices}>
        {[{id: null, label: 'All work', count: TOTAL}, ...CHOICES].map(({id, label, practice, count}) => (
          <button
            key={label}
            type="button"
            className={styles.choice}
            data-practice={practice}
            aria-pressed={selected === id}
            onClick={() => onPick(id)}>
            <span className={styles.dot} />
            {label} <span className={styles.count}>{count}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function WorkSections({children}) {
  const selected = useFilter();
  const results = useRef(null);
  const location = useLocation();
  const lastLocation = useRef(location);

  // A link to a section must work when the filter hides that section. So each
  // link on this page sets the filter back to "All", and then goes to the
  // section.
  useEffect(() => {
    if (lastLocation.current === location) return;
    lastLocation.current = location;
    setFilter(null);
    if (location.hash) {
      requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
      });
    }
  }, [location]);

  // Start each visit to the page at "All".
  useEffect(() => () => setFilter(null), []);

  // The filter stays in view while the page scrolls, so a choice can be made
  // far down the page. Go back to where the matching cards now start.
  const pick = (id) => {
    setFilter(id);
    requestAnimationFrame(() => {
      if (results.current?.getBoundingClientRect().top < 0) results.current.scrollIntoView();
    });
  };

  const choice = CHOICES.find(({id}) => id === selected);
  return (
    <div className={styles.columns}>
      <div className={styles.side}>
        <OnThisPage selected={selected} />
        <Filter selected={selected} onPick={pick} />
        <p className={styles.srOnly} aria-live="polite">
          {choice ? `Showing ${choice.count} of ${TOTAL} samples: ${choice.label}.` : `Showing all ${TOTAL} samples.`}
        </p>
      </div>
      <div className={styles.results} ref={results}>{children}</div>
    </div>
  );
}
