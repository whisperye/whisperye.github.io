document.getElementById('app')?.addEventListener('click', event => {
  const day = event.target.closest('.aurora-journal .calendar [data-day]');
  if (!day) return;
  for (const link of day.closest('.calendar').querySelectorAll('[data-published]')) {
    link.hidden = link.dataset.published !== day.dataset.day;
  }
});
