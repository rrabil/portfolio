/**
 * The "Filter by topic" chips on the Work page: an "All" chip, then one row
 * per tag group (Organization, Tools, Skills) with a chip for each tag that
 * a card uses. Labels and groups come from docs/tags.yml. Each chip is a
 * real <button> with aria-pressed, so keyboard and screen reader users get
 * the same control. A polite live region says how many cards show.
 */
import React, {useEffect} from 'react';
import {technicalWriting, iaKm, aiKnowledge, careerCraft} from './data';
import {useTopic, setTopic, matches} from './filterStore';
import {useTagVocab, TAG_GROUPS} from './tagVocab';
import styles from './styles.module.css';

const allItems = [...technicalWriting, ...iaKm, ...aiKnowledge, ...careerCraft];
const usedTags = new Set(allItems.flatMap((item) => item.tags || []));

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
  const vocab = useTagVocab();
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
      </div>
      {TAG_GROUPS.map((group) => {
        const tags = Object.keys(vocab)
          .filter((key) => vocab[key].group === group.id && usedTags.has(key))
          .sort((a, b) => vocab[a].label.localeCompare(vocab[b].label));
        if (!tags.length) return null;
        const labelId = `topic-filter-${group.id}`;
        return (
          <div className={styles.chipGroup} key={group.id}>
            <p className={styles.chipGroupLabel} id={labelId}>
              {group.label}
            </p>
            <div className={styles.chipRow} role="group" aria-labelledby={labelId}>
              {tags.map((key) => (
                <Chip
                  key={key}
                  label={vocab[key].label}
                  pressed={topic === key}
                  onClick={() => setTopic(key)}
                />
              ))}
            </div>
          </div>
        );
      })}
      <p className={styles.srOnly} aria-live="polite">
        {topic === null
          ? `All ${count} samples show.`
          : `${count} of ${allItems.length} samples show. Topic: ${vocab[topic]?.label}.`}
      </p>
    </div>
  );
}
