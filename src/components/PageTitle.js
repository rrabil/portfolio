/**
 * A page title with the "Use with AI" menu.
 *
 * Three options, on purpose (Richard's choice, 2026-12-13): Copy as
 * Markdown, View as Markdown, and View llms.txt. No Open in ChatGPT/Claude.
 */
import React, {createContext} from 'react';
import keepHyphenatedWords from './keepHyphenatedWords';
import UseWithAI from './UseWithAI';

const MENU_OPTIONS = ['copy-markdown', 'view-markdown', 'view-llms-txt'];

/** True for text whose title is shown somewhere else on the page. */
export const TitleInBandContext = createContext(false);

export default function PageTitle({as: Heading = 'h1', children, ...props}) {
  return (
    <div className="page-title-row">
      <Heading {...props}>{keepHyphenatedWords(children)}</Heading>
      <UseWithAI options={MENU_OPTIONS} />
    </div>
  );
}
