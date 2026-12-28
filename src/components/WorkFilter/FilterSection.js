/**
 * Wraps a part of the Work page (heading, text, and cards) that the filter
 * can hide. `show` lists the filter ids that keep it on the page, separated
 * by spaces. "All" always shows it.
 */
import React from 'react';
import {useFilter} from './store';

export default function FilterSection({show, children}) {
  const selected = useFilter();
  return <section hidden={selected !== null && !show.split(' ').includes(selected)}>{children}</section>;
}
