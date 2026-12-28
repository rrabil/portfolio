/**
 * Adds the filter under the left navigation, on the Work page only.
 */
import React from 'react';
import Content from '@theme-original/DocSidebar/Desktop/Content';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import WorkFilter from '@site/src/components/WorkFilter';
import styles from './styles.module.css';

const WORK_PAGE = '/docs/portfolio/samples';

export default function ContentWrapper(props) {
  const {withBaseUrl} = useBaseUrlUtils();
  if (props.path.replace(/\/$/, '') !== withBaseUrl(WORK_PAGE)) {
    return <Content {...props} />;
  }
  return (
    <div className={styles.scroll}>
      <Content {...props} />
      <WorkFilter placement="sidebar" />
    </div>
  );
}
