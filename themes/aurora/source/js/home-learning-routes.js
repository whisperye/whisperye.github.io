(() => {
  const app = document.getElementById('app');
  const template = document.getElementById('home-learning-routes-template');
  if (!app || !template) return;

  const routes = template.content.firstElementChild.cloneNode(true);
  const mobileTagLabels = new Set(['标签', '標簽', '標籤', 'Tags']);

  function syncLayout() {
    const list = app.querySelector('#article-list');
    if (list && list.previousElementSibling !== routes) list.before(routes);

    // Aurora's desktop links have a data-menu attribute; the drawer's don't.
    // Keep Tags in the theme config so /tags/ still has a translated page title.
    for (const item of app.querySelectorAll('#App-Mobile-Profile > ul > li')) {
      const labels = Array.from(item.firstElementChild?.children ?? []);
      item.classList.toggle('mobile-menu-tags', labels.some(label => mobileTagLabels.has(label.textContent.trim())));
    }
  }

  new MutationObserver(syncLayout).observe(app, { childList: true, subtree: true });
  syncLayout();
})();
