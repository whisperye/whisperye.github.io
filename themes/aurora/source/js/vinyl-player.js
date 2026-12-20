(() => {
  const player = document.getElementById('vinyl-player');
  const button = document.getElementById('vinyl-toggle');
  const panel = document.getElementById('vinyl-panel');
  if (!player || !button || !panel) return;

  const iframe = panel.querySelector('iframe');
  const margin = 8;
  const gap = 10;
  const dragThreshold = 6;
  const viewportWidth = () => document.documentElement.clientWidth;
  const clamp = (value, max) => Math.max(margin, Math.min(value, max));
  let drag;

  function fitPanel() {
    if (panel.hidden) return;
    const ball = player.getBoundingClientRect();
    const above = ball.top - margin - gap;
    const below = innerHeight - ball.bottom - margin - gap;
    const showAbove = above >= iframe.offsetHeight || above >= below;
    panel.style.left = `${clamp(ball.right - panel.offsetWidth, viewportWidth() - panel.offsetWidth - margin) - ball.left}px`;
    panel.style.top = showAbove ? 'auto' : `calc(100% + ${gap}px)`;
    panel.style.bottom = showAbove ? `calc(100% + ${gap}px)` : 'auto';
    panel.style.maxHeight = `${Math.max(0, showAbove ? above : below)}px`;
  }

  function moveBall(x, y) {
    player.style.right = 'auto';
    player.style.left = `${clamp(x, viewportWidth() - player.offsetWidth - margin)}px`;
    player.style.top = `${clamp(y, innerHeight - player.offsetHeight - margin)}px`;
    fitPanel();
  }

  function showPanel(open) {
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    if (open) {
      if (!iframe.hasAttribute('src')) iframe.src = iframe.dataset.src;
      fitPanel();
    }
  }

  button.addEventListener('pointerdown', event => {
    if (drag || !event.isPrimary || event.button !== 0) return;
    const ball = player.getBoundingClientRect();
    drag = { id: event.pointerId, fromX: event.clientX, fromY: event.clientY, x: ball.left, y: ball.top, moved: false };
    player.setAttribute('data-dragging', '');
    button.setPointerCapture(event.pointerId);
  });

  window.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.fromX;
    const dy = event.clientY - drag.fromY;
    if (!drag.moved && Math.hypot(dx, dy) < dragThreshold) return;
    drag.moved = true;
    moveBall(drag.x + dx, drag.y + dy);
  }, true);

  function finishDrag(event) {
    if (!drag || (event.type !== 'blur' && event.pointerId !== drag.id)) return;
    const tapped = event.type === 'pointerup' && !drag.moved &&
      Math.hypot(event.clientX - drag.fromX, event.clientY - drag.fromY) < dragThreshold;
    drag = undefined;
    player.removeAttribute('data-dragging');
    if (tapped) showPanel(panel.hidden);
  }

  window.addEventListener('pointerup', finishDrag, true);
  window.addEventListener('pointercancel', finishDrag, true);
  window.addEventListener('blur', finishDrag);

  button.addEventListener('click', event => {
    // Pointer gestures are handled above; keyboard and assistive clicks have no click count.
    if (event.detail === 0) showPanel(panel.hidden);
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || panel.hidden || !player.contains(document.activeElement)) return;
    showPanel(false);
    button.focus();
  });

  window.addEventListener('resize', () => {
    if (player.style.left) {
      const ball = player.getBoundingClientRect();
      moveBall(ball.left, ball.top);
    } else {
      fitPanel();
    }
  });
})();
