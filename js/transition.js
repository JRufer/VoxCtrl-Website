/* Page-to-page transitions: tell the browser which way we are moving through the site,
   so the old page slides out and the new one slides in from the matching side.
   Loaded in <head> so it runs before the first frame. Browsers without cross-document
   view transitions ignore all of this and navigate as usual. */
(() => {
  const order = ['index', 'features', 'keys', 'vox-ai', 'server', 'releases', 'privacy', 'download'];
  const rank = (url) => {
    if (!url) return -1;
    const name = new URL(url, location.href).pathname.split('/').pop().replace(/\.html$/, '') || 'index';
    return order.indexOf(name);
  };
  const direction = (from, to) => {
    const a = rank(from), b = rank(to);
    if (a < 0 || b < 0 || a === b) return 'forward';
    return b > a ? 'forward' : 'back';
  };
  addEventListener('pageswap', (e) => {
    if (e.viewTransition && e.activation && e.activation.entry) {
      e.viewTransition.types.add(direction(location.href, e.activation.entry.url));
    }
  });
  addEventListener('pagereveal', (e) => {
    if (!e.viewTransition) return;
    const act = window.navigation && navigation.activation;
    const from = act && act.from ? act.from.url : document.referrer;
    e.viewTransition.types.add(direction(from, location.href));
  });
})();
