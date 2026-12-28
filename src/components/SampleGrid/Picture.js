/**
 * A sample's picture, tinted with the color of its section: the picture is
 * blended into the section's pale color, so the whole set looks like one.
 */
import React from 'react';
import clsx from 'clsx';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

export default function Picture({src, className, loading = 'lazy'}) {
  const {withBaseUrl} = useBaseUrlUtils();
  return (
    <span className={clsx(styles.picture, className)}>
      {src && <img src={withBaseUrl(src)} alt="" loading={loading} decoding="async" />}
    </span>
  );
}
