import React from 'react';

/** Keep hyphenated words such as "Agent-Ready" on one line in a title. */
export default function keepHyphenatedWords(children) {
  return React.Children.map(children, (child) =>
    typeof child === 'string'
      ? child.split(/(\S+-\S+)/).map((part, i) =>
          i % 2 ? <span key={i} style={{whiteSpace: 'nowrap'}}>{part}</span> : part
        )
      : child
  );
}
