/** The four large cards at the top of the Work page. Each goes to its section. */
import React from 'react';
import Link from '@docusaurus/Link';
import Arrow from '../Arrow';
import Picture from '../SampleGrid/Picture';
import {PRACTICES} from '../practices';
import styles from './styles.module.css';

export default function SectionCards() {
  return (
    <nav className={styles.jump} aria-labelledby="jump-to-a-section">
      <p className={styles.jumpTitle} id="jump-to-a-section">Jump to a section</p>
      <div className={styles.jumpCards}>
        {PRACTICES.map(({id, name, anchor, items, picture}) => (
          <Link key={id} className={styles.jumpCard} to={`#${anchor}`} data-practice={id}>
            <span className={styles.jumpText}>
              <span className={styles.jumpName}>{name}</span>
              <span className={styles.jumpMore}>
                See {items.length} pieces <Arrow direction="down" size={17} />
              </span>
            </span>
            <Picture className={styles.jumpPicture} src={picture} loading="eager" />
          </Link>
        ))}
      </div>
    </nav>
  );
}
