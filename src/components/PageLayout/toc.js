/** The headings of the current page. src/theme/MDXPage sets them. */
import {createContext, useContext} from 'react';

export const PageTocContext = createContext([]);
export const usePageToc = () => useContext(PageTocContext);
