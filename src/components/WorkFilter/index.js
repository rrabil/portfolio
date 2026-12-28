/**
 * The filter on the Work page. It shows in one of two places, by screen
 * width: under the left navigation on a computer (`placement="sidebar"`,
 * added in src/theme/DocSidebar/Desktop/Content), and above the cards on a
 * phone or tablet (`<WorkFilter />` in docs/portfolio/samples.md).
 */
import React, {useEffect, useRef} from 'react';
import {useLocation} from '@docusaurus/router';
import {productDocs, developerDocs, reportsAndTraining, iaKm, aiKnowledge, careerCraft} from '../SampleGrid/data';
import {setFilter, useFilter} from './store';
import styles from './styles.module.css';

// `label` must match the heading of the section on the Work page. `id` must
// be in the `show` list of that section's FilterSection.
const CHOICES = [
  {id: 'product-docs', label: 'Product Docs', items: productDocs},
  {id: 'developer-docs', label: 'Developer Docs', items: developerDocs},
  {id: 'reports', label: 'Reports, Design, and Training', items: reportsAndTraining},
  {id: 'knowledge-architecture', label: 'Knowledge Architecture', items: iaKm},
  {id: 'content-engineering', label: 'Content Engineering', items: aiKnowledge},
  {id: 'career-craft', label: 'Career & Craft', items: careerCraft},
];
const TOTAL = CHOICES.reduce((sum, choice) => sum + choice.items.length, 0);

function FilterButtons({onPick}) {
  const selected = useFilter();
  return [{id: null, label: 'All', count: TOTAL}, ...CHOICES].map(({id, label, items, count}) => (
    <button
      key={label}
      type="button"
      className={styles.choice}
      aria-pressed={selected === id}
      onClick={() => {
        setFilter(id);
        onPick?.();
      }}>
      {label} <span className={styles.count}>{count ?? items.length}</span>
    </button>
  ));
}

// The sidebar stays in view while the page scrolls, so a choice can be made
// far down the page. Go back to the top, where the matching cards now are.
function SidebarFilter() {
  return (
    <div className={`${styles.filter} ${styles.sidebar}`} role="group" aria-label="Filter the work samples">
      <p className={styles.label}>Filter</p>
      <FilterButtons onPick={() => window.scrollTo({top: 0})} />
    </div>
  );
}

function PageFilter() {
  const selected = useFilter();
  const location = useLocation();
  const lastLocation = useRef(location);

  // A link to a section (such as those in the left navigation) must work
  // when the filter hides that section. So each link on this page sets the
  // filter back to "All", and then goes to the section.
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

  const choice = CHOICES.find(({id}) => id === selected);
  return (
    <>
      <div className={`${styles.filter} ${styles.page}`} role="group" aria-label="Filter the work samples">
        <p className={styles.label}>Filter</p>
        <FilterButtons />
      </div>
      <p className={styles.srOnly} aria-live="polite">
        {choice ? `Showing ${choice.items.length} of ${TOTAL} samples: ${choice.label}.` : `Showing all ${TOTAL} samples.`}
      </p>
    </>
  );
}

export default function WorkFilter({placement = 'page'}) {
  return placement === 'sidebar' ? <SidebarFilter /> : <PageFilter />;
}
