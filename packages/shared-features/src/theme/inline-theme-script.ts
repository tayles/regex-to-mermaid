import { DARK_MEDIA_QUERY, THEME_ATTRIBUTE, THEME_STORAGE_KEY } from './theme.ts';

/**
 * Inline script for `<head>` (Astro: `<script is:inline set:html={THEME_INLINE_SCRIPT} />`).
 * Reads the zustand-persisted preference and sets `data-theme` before first paint.
 * Keep in sync with the store's persisted shape: `{ "state": { "preference": "..." } }`.
 * Corrupt storage falls back to the system preference instead of leaving the page unthemed.
 */
export const THEME_INLINE_SCRIPT = [
  '(function(){',
  `var k=${JSON.stringify(THEME_STORAGE_KEY)};var p='system';`,
  "try{var raw=localStorage.getItem(k);if(raw){var s=JSON.parse(raw);var c=s&&s.state&&s.state.preference;if(c==='light'||c==='dark'||c==='system'){p=c}}}catch(e){}",
  `try{var d=p==='dark'||(p==='system'&&window.matchMedia(${JSON.stringify(DARK_MEDIA_QUERY)}).matches);`,
  `var r=document.documentElement;r.setAttribute(${JSON.stringify(THEME_ATTRIBUTE)},d?'dark':'light');r.style.colorScheme=d?'dark':'light'}catch(e){}`,
  '})();',
].join('');
