// Whether this page is the static website (GitHub Pages), as opposed to the desktop app or
// `npm start`. The Pages workflow (.github/workflows/pages.yml) adds the marker below to index.html.
// Known at startup, unlike dataMode() in env.js, so it can pick first-run defaults.
export const IS_STATIC_SITE = typeof document !== 'undefined'
  && !!document.querySelector('meta[name="goldview-static-site"]');
