/**
 * Wraps a part of the Work page (heading, text, and cards) that the filter
 * can hide. `show` lists the filter ids that keep it on the page, separated
 * by spaces. "All" always shows it. `practice` marks one of the four main
 * sections and gives it its color (see src/components/practices.js).
 */
import React from 'react';
import {useFilter} from './store';
import styles from './styles.module.css';

export default function FilterSection({show, practice, children}) {
  const selected = useFilter();
  return (
    <section
      className={practice && styles.section}
      data-practice={practice}
      hidden={selected !== null && !show.split(' ').includes(selected)}>
      {children}
    </section>
  );
}
