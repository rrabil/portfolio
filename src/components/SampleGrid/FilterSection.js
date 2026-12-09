/**
 * Wraps one Work section (heading, intro, and card grid). When a topic is
 * selected and no card in `items` has it, the whole section hides, so the
 * page shows no empty headings. With "All" (the default, and the only state
 * without JavaScript) every section shows.
 */
import React from 'react';
import {useTopic, matches} from './filterStore';
import styles from './styles.module.css';

export default function FilterSection({items, children}) {
  const topic = useTopic();
  const empty = !items.some((item) => matches(item, topic));
  return <section className={styles.filterSection} hidden={empty}>{children}</section>;
}
