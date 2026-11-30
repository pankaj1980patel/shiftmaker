// Which browser we're running in, for user-facing text and store links.
// One build per store, but the Chrome zip also runs in Edge, Brave etc., so
// read it at runtime. Edge's and Opera's user agents contain "Chrome/" too:
// check Edg/ and OPR/ first. (Brave and Vivaldi send a plain Chrome UA.)
const ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';

function detect() {
  let m;
  if ((m = ua.match(/Firefox\/([\d.]+)/))) return { id: 'firefox', name: 'Firefox', version: m[1] };
  if ((m = ua.match(/Edg\/([\d.]+)/))) return { id: 'edge', name: 'Edge', version: m[1] };
  if ((m = ua.match(/OPR\/([\d.]+)/))) return { id: 'opera', name: 'Opera', version: m[1] };
  if ((m = ua.match(/Chrome\/([\d.]+)/))) return { id: 'chrome', name: 'Chrome', version: m[1] };
  return { id: 'other', name: 'your browser', version: '?' };
}

export const BROWSER = detect();

// Store listing to rate ShiftMate on. null → no listing yet (link hidden).
// Everything that isn't Firefox runs the Chrome build and installs it from
// the Chrome Web Store (Edge, Opera, Brave… included), so rate it there.
// Fill in the Firefox URL once the AMO listing is live.
const CHROME_STORE_URL = 'https://chromewebstore.google.com/detail/kjglhonepkcmbcapgbnnihoihhanhdee';
const FIREFOX_STORE_URL = null;
export const STORE_URL = BROWSER.id === 'firefox' ? FIREFOX_STORE_URL : CHROME_STORE_URL;
