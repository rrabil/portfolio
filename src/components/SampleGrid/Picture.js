/**
 * A sample's picture, tinted with the color of its section: the picture is
 * blended into the section's pale color, so the whole set looks like one.
 *
 * The picture is a CSS background, not an <img>. Chrome on phones and other
 * sharp screens cuts the corners of a blended <img> too round, so the pale
 * color shows in the corners. A blended background doesn't have that problem.
 * It has no text description because the title beside it says what it is.
 */
import React from 'react';
import clsx from 'clsx';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

export default function Picture({src, className}) {
  const {withBaseUrl} = useBaseUrlUtils();
  return (
    <span className={clsx(styles.picture, className)}>
      <span
        className={styles.image}
        style={src && {backgroundImage: `url("${withBaseUrl(src)}")`}}
      />
    </span>
  );
}
