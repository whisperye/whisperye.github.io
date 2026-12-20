export function routeArticleLinks(router) {
  const app = document.getElementById('app');

  // Journal and article HTML use ordinary anchors. Reuse the existing router
  // so clicking them doesn't unload the document and its music player.
  app?.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || !(event.target instanceof Element)) return;

    const link = event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target.toLowerCase() !== '_self')) return;
    if (link.getAttribute('href').trim().startsWith('#')) return;

    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || !/^\/post\/[^/]+\/?$/.test(url.pathname)) return;

    event.preventDefault();
    router.push(url.pathname + url.search + url.hash).catch(() => location.assign(url.href));
  });
}
