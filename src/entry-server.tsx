/* eslint-disable react-refresh/only-export-components */
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import {
  ALL_INDEXABLE_PATHS,
  SITE_ORIGIN,
  localizePath,
  stripLocalePrefix,
} from './data/seoRoutes';
import { getRouteSeoMeta, type RouteSeoMeta } from './utils/seo';

export { ALL_INDEXABLE_PATHS, SITE_ORIGIN, localizePath, stripLocalePrefix };

export interface RenderResult {
  appHtml: string;
  seoMeta: RouteSeoMeta;
}

export function render(url: string): RenderResult {
  const appHtml = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
  const seoMeta = getRouteSeoMeta(url);
  return { appHtml, seoMeta };
}
