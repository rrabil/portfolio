/**
 * The "Filter by topic" chip row on the Work page: an "All" chip plus one
 * chip per tag in data.js. Each chip is a real <button> with aria-pressed,
 * so keyboard and screen reader users get the same control. A polite live
 * region says how many cards show after each change.
 */
import React, {useEffect} from 'react';
import {allTags, technicalWriting, iaKm, aiKnowledge, careerCraft} from './data';
import {useTopic, setTopic, matches} from './filterStore';
import styles from './styles.module.css';

const allItems = [...technicalWriting, ...iaKm, ...aiKnowledge, ...careerCraft];

function Chip({label, pressed, onClick}) {
  return (
    <button
      type="button"
      className={`${styles.chip} ${pressed ? styles.chipSelected : ''}`}
      aria-pressed={pressed}
      onClick={onClick}>
      {label}
    </button>
  );
}

export default function TopicFilter() {
  const topic = useTopic();
  // Start each visit to the page at "All".
  useEffect(() => () => setTopic(null), []);
  const count = allItems.filter((item) => matches(item, topic)).length;
  return (
    <div className={styles.filter}>
      <p className={styles.filterLabel} id="topic-filter-label">
        Filter by topic
      </p>
      <div className={styles.chipRow} role="group" aria-labelledby="topic-filter-label">
        <Chip label="All" pressed={topic === null} onClick={() => setTopic(null)} />
        {allTags.map((tag) => (
          <Chip key={tag} label={tag} pressed={topic === tag} onClick={() => setTopic(tag)} />
        ))}
      </div>
      <p className={styles.srOnly} aria-live="polite">
        {topic === null
          ? `All ${count} samples show.`
          : `${count} of ${allItems.length} samples show. Topic: ${topic}.`}
      </p>
    </div>
  );
}
