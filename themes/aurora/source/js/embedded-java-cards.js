(() => {
  if (!window.ResizeObserver) return;

  const scriptUrl = document.currentScript.src;
  const demosUrl = new URL('../demos/', scriptUrl);
  const styleUrl = new URL('../css/embedded-java-cards.css', scriptUrl).href;
  const cards = new Map();

  function detach(frame) {
    const card = cards.get(frame);
    if (!card) return;
    card.observer.disconnect();
    frame.style.height = card.fallbackHeight;
    cards.delete(frame);
  }

  function attach(frame) {
    const page = frame.contentDocument;
    if (cards.get(frame)?.page === page) return;
    detach(frame);

    if (!page || page.readyState !== 'complete' || !frame.closest('.post-html')) return;
    const url = new URL(page.URL);
    if (url.origin !== demosUrl.origin || !url.pathname.startsWith(demosUrl.pathname)) return;
    const fileName = url.pathname.slice(demosUrl.pathname.length);
    if (!/^(java-[a-z0-9-]+-(card|template)\.html|(consumer|function|predicate|supplier|optional|optional-basic)-card\.html)$/i.test(fileName)) return;

    const wrap = page.querySelector('.wrap');
    if (!wrap) return;

    const style = page.createElement('link');
    style.rel = 'stylesheet';
    style.href = styleUrl;

    const resize = () => {
      // The root is at least as tall as the iframe. Measure the card so it can also shrink.
      const { width, height } = wrap.getBoundingClientRect();
      if (width && height && frame.style.height !== `${Math.ceil(height)}px`) {
        frame.style.height = `${Math.ceil(height)}px`;
      }
    };
    const observer = new ResizeObserver(resize);
    const card = { page, observer, fallbackHeight: frame.style.height };
    cards.set(frame, card);
    style.addEventListener('load', () => {
      if (cards.get(frame) !== card) return;
      observer.observe(wrap);
      resize();
    }, { once: true });
    page.head.append(style);
  }

  // Aurora inserts and replaces article HTML during navigation.
  document.addEventListener('load', ({ target }) => {
    if (target instanceof HTMLIFrameElement) attach(target);
  }, true);
  document.querySelectorAll('.post-html iframe').forEach(attach);

  new MutationObserver(() => {
    for (const frame of cards.keys()) {
      if (!frame.isConnected) detach(frame);
    }
  }).observe(document.body, { childList: true, subtree: true });
})();
