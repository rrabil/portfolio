import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import Arrow from '../Arrow';
import keepHyphenatedWords from '../keepHyphenatedWords';
import Picture from './Picture';
import styles from './styles.module.css';

// `page: true` marks a card for a story page on this site: its link always
// says "Read more", it opens in the same tab, and Docusaurus checks its link
// at build time. `internal: true` is for files such as PDFs, which open in a
// new tab like the external links do.
function CardLink({item, className, ...props}) {
  const {withBaseUrl} = useBaseUrlUtils();
  if (item.page) {
    return <Link className={clsx(styles.card, className)} to={item.href} {...props} />;
  }
  return (
    <a
      className={clsx(styles.card, className)}
      href={item.internal ? withBaseUrl(item.href) : item.href}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  );
}

// A picture on top with the text below. `size` is small, wide, big,
// or side (the picture on the left). Small tiles don't show the description.
function Tile({item, size, CardTitle}) {
  return (
    <CardLink item={item} className={clsx(styles.tile, styles[size])}>
      <Picture src={item.thumb} fullColor={item.fullColor} />
      <span className={styles.text}>
        <span className={styles.meta}>{item.meta}</span>
        <CardTitle>{keepHyphenatedWords(item.title)}</CardTitle>
        {size !== 'small' && <span className={styles.blurb}>{item.blurb}</span>}
        <span className={styles.more}>
          {item.page ? 'Read more' : item.readLabel}
          <Arrow direction={item.page ? 'forward' : 'out'} />
        </span>
      </span>
    </CardLink>
  );
}

/** A small picture beside the title. `practice` sets the color, if the row is not in a section. */
export function SampleRow({item, practice, CardTitle = 'h3', className}) {
  return (
    <CardLink item={item} className={clsx(styles.row, className)} data-practice={practice}>
      <Picture src={item.thumb} />
      <span className={styles.text}>
        <span className={styles.meta}>{item.meta}</span>
        <CardTitle>{keepHyphenatedWords(item.title)}</CardTitle>
      </span>
    </CardLink>
  );
}

// The size of each tile in a layout, by position.
const TILE_SIZES = {
  feature: (i) => (i === 0 ? 'big' : 'small'),
  lead: (i) => (i === 0 ? 'big' : 'side'),
  pair: () => 'big',
  wide: () => 'wide',
  thirds: () => 'small',
};

/**
 * The cards of one section or group.
 *
 * `layout` sets how they are arranged on a computer:
 *   feature  the first card large, the rest small beside it (the default)
 *   lead     the first card large, and two cards beside it with the picture on the left
 *   pair     two large cards
 *   wide     two medium cards
 *   thirds   three small cards in a row
 *   list     two columns of rows, for a long list
 * In a narrow window or on a tablet, the cards are in two columns.
 * On a phone, every layout is a list of rows.
 *
 * `headingLevel` is the level of the card titles. Use 4 when the grid sits
 * under a subheading (###), so the page outline stays in order.
 */
export default function SampleGrid({items, layout = 'feature', headingLevel = 3}) {
  const CardTitle = `h${headingLevel}`;
  if (layout === 'list') {
    return (
      <div className={styles.list}>
        {items.map((item) => (
          <SampleRow key={item.title} item={item} CardTitle={CardTitle} />
        ))}
      </div>
    );
  }
  return (
    <div className={clsx(styles.grid, layout === 'feature' && styles.feature, layout === 'thirds' && styles.thirds)}>
      {items.map((item, i) => (
        <Tile key={item.title} item={item} size={TILE_SIZES[layout](i)} CardTitle={CardTitle} />
      ))}
    </div>
  );
}
