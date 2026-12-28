/**
 * The "page not found" page. It lists the main pages, so a person or an AI
 * agent with a wrong address still finds a way in. Keep the list in step with
 * `top_pages` in sample.meta.yml (the kit's helpful-404 check compares them).
 */
import React from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';

const MAIN_PAGES = [
  {to: '/', title: 'Home'},
  {to: '/work/', title: 'Work'},
  {to: '/about/', title: 'About Me'},
  {to: '/resume/', title: 'Resume'},
  {to: '/how-i-built-this/', title: 'How I Built This'},
];

export default function NotFoundContent({className}) {
  return (
    <main className={clsx('container margin-vert--xl', className)}>
      <div className="row">
        <article className="col col--6 col--offset-3 prose">
          <Heading as="h1" className="hero__title">
            Page Not Found
          </Heading>
          <p>There is no page at this address. Try one of these pages:</p>
          <ul>
            {MAIN_PAGES.map((page) => (
              <li key={page.to}>
                <Link to={page.to}>{page.title}</Link>
              </li>
            ))}
          </ul>
          <p>
            For a list of every page, see <a href="/llms.txt">llms.txt</a>.
          </p>
        </article>
      </div>
    </main>
  );
}
