const { text } = require('node:stream/consumers');
const path = require('node:path');

if (hexo.config.theme === 'aurora' && hexo.config.aurora_journal) {
  const directory = path.join(hexo.base_dir, 'themes/aurora/journal');
  const { series, milestones } = require(path.join(directory, 'content.js'));
  const pages = { timeline: ['成长时间轴', 'Timeline'], life: ['生活随笔', 'Life'] };
  const readJson = async name => JSON.parse(await text(hexo.route.get(name)));
  const render = (name, locals) => hexo.render.render({ path: path.join(directory, `${name}.ejs`) }, locals);

  async function adaptRouter(shell) {
    const entry = shell.match(/<script type="module"[^>]*src="\/(static\/js\/[^"/]+\.js)"/)?.[1];
    if (!entry || !hexo.route.get(entry)) throw new Error('Aurora entry script missing');
    const source = await text(hexo.route.get(entry));
    // Key custom pages by slug because Aurora only loads their content on mount.
    const view = '({Component:w})=>[P(Rt,{name:"fade-slide-y",mode:"out-in"},{default:Fe(()=>[(O(),we(uf(w)))])';
    const mount = /\.use\((\w+)\)\.use\(In\)\.use\(g_\)[^;]*;L_\(ni\);I_\.registerScrollSpy\(ni\);ni\.mount\("#app"\);/;
    if (!source.includes(view) || !mount.test(source)) throw new Error('Check Aurora router integration after theme upgrade');
    const keyed = view.replace('Component:w', 'Component:w,route:currentRoute')
      .replace('we(uf(w))', 'we(uf(w),currentRoute.name==="page-slug"?{key:currentRoute.params.slug}:null)');
    const routed = source.replace(view, keyed)
      .replace(mount, (setup, router) => `${setup}routeArticleLinks(${router});`);
    hexo.route.set(entry, `import { routeArticleLinks } from '../../js/article-links.js';\n${routed}`);
  }

  hexo.extend.filter.register('_after_html_render', html => html.replace('</head>',
    '<link rel="stylesheet" href="/journal/aurora.css"><script defer src="/journal/calendar.js"></script></head>'), 30);

  // Use Aurora's normal /page/:slug view and JSON API for journal pages.
  hexo.extend.filter.register('after_generate', async () => {
    const site = await readJson('api/site.json');
    const shell = await text(hexo.route.get('index.html'));
    await adaptRouter(shell);
    const articles = hexo.route.list().filter(key => /^api\/articles\/[^/]+\.json$/.test(key));
    const posts = await Promise.all(articles.map(readJson));
    posts.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
    for (const post of posts) {
      const group = Object.keys(series).find(key => series[key].includes(post.slug));
      if (group) {
        const items = series[group].map(slug => posts.find(p => p.slug === slug)).filter(Boolean);
        const links = await render('series', { group, items, post });
        hexo.route.set(post.path, JSON.stringify({ ...post, content: links + post.content }));
      }
    }
    const cards = posts.map(p => ({
      title: p.title, href: `/post/${p.slug}/`, summary: p.text,
      life: p.slug === 'hello-world' || p.slug === 'live-thanks' || p.tags.some(t => t.name === '生活'),
      day: new Date(Date.parse(p.date) + 8 * 3600000).toISOString().slice(0, 10)
    }));
    const aboutRoute = 'api/pages/about/index.json';
    const about = await readJson(aboutRoute);
    about.content += await render('calendar', { posts: cards });
    hexo.route.set(aboutRoute, JSON.stringify(about));

    for (const [slug, [title, en]] of Object.entries(pages)) {
      site.theme_config.menu[slug] = { name: slug, path: `/page/${slug}`,
        i18n: { 'zh-CN': title, 'zh-TW': title, en } };
      const content = await render(slug, { milestones, posts: cards });
      const symbolsCount = content.replace(/<[^>]+>|\s/g, '').length;
      const count_time = { symbolsCount, symbolsTime: `${Math.ceil(symbolsCount / 500)} mins.` };
      const route = `api/pages/${slug}/index.json`;
      hexo.route.set(route, JSON.stringify({ title, uid: slug, path: route, comments: false,
        content, text: title, count_time, data: [], toc: '', date: posts[0]?.date, updated: posts[0]?.updated }));
      hexo.route.set(`page/${slug}/index.html`, shell);
    }
    hexo.route.set('api/site.json', JSON.stringify(site));
  }, 40);
}
