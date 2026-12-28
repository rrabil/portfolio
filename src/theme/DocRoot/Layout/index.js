/**
 * Work and the story pages use the full width of the window. They have their
 * own menus, so there is no room kept for the Docusaurus left navigation.
 */
import React from 'react';
import BackToTopButton from '@theme/BackToTopButton';

export default function DocRootLayout({children}) {
  return (
    <main>
      <BackToTopButton />
      {children}
    </main>
  );
}
