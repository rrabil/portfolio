/**
 * The site's own arrow in place of the Docusaurus external link icon, for the
 * links in the top menu and the footer that open another site.
 */
import React from 'react';
import Arrow from '@site/src/components/Arrow';

export default function IconExternalLink() {
  return (
    <span className="external-link-icon" role="img" aria-label="(opens in new tab)">
      <Arrow direction="out" size={13} />
    </span>
  );
}
