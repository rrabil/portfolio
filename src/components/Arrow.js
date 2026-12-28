import React from 'react';

const PATHS = {
  forward: 'M4 12H20M20 12L14 6M20 12L14 18',
  down: 'M12 4V20M12 20L6 14M12 20L18 14',
  out: 'M7 17L17 7M17 7H9M17 7V15',
};

/**
 * The small arrow beside a link: `forward` for a page on this site, `down`
 * for a place on the same page, and `out` for another site.
 */
export default function Arrow({direction = 'forward', size = 15}) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={{flex: 'none'}}>
      <path
        d={PATHS[direction]}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
