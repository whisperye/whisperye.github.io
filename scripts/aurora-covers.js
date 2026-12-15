// Aurora links each card to /post/<slug>. Scope the crop to that link so two
// posts using the same image can have different framing, even after filtering.
function coverRule(post) {
  const view = post.cover_view;
  if (!view || !['cover', 'contain'].includes(view.fit)) return '';

  const percent = (n, fallback, min, max) => Number.isFinite(n)
    ? Math.min(max, Math.max(min, n)) : fallback;
  const position = `${percent(view.x, 50, 0, 100)}% ${percent(view.y, 50, 0, 100)}%`;
  const scale = percent(view.zoom, 100, 100, 300) / 100;
  const url = `/post/${encodeURIComponent(post.slug)}`;
  const frame = `.article-container:has(a:is([href="${url}"],[href="${url}/"])) :is(.article-thumbnail,.feature-thumbnail)`;
  return `${frame} { overflow: hidden; }
    ${frame} > img {
      width: 100%; height: 100%; object-fit: ${view.fit}; object-position: ${position};
      transform-origin: ${position}; scale: ${scale};
    }`;
}

if (hexo.config.theme === 'aurora') {
  hexo.extend.filter.register('_after_html_render', html => {
    const rules = hexo.locals.get('posts').toArray().map(coverRule).filter(Boolean).join('\n');
    return rules ? html.replace('</head>', () => `<style id="cover-views">${rules}</style></head>`) : html;
  }, 35);
}
