/**
 * Lets a sidebar category link to a heading on a page. Docusaurus supports
 * only a doc or a generated index as a category link, so sidebars.js puts
 * the address in `customProps.href`.
 */
import React from 'react';
import Category from '@theme-original/DocSidebarItem/Category';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';

export default function CategoryWrapper({item, ...props}) {
  const {withBaseUrl} = useBaseUrlUtils();
  const href = item.customProps?.href;
  return <Category {...props} item={href ? {...item, href: withBaseUrl(href)} : item} />;
}
