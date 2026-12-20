document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  document.querySelectorAll('[data-filter-group]').forEach((group) => {
    const buttons = group.querySelectorAll('[data-filter]');
    const cards = document.querySelectorAll(`[data-filterable="${group.dataset.filterGroup}"]`);
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const selected = button.dataset.filter;
        buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
        cards.forEach((card) => {
          const categories = (card.dataset.category || '').split(' ');
          card.hidden = selected !== 'all' && !categories.includes(selected);
        });
      });
    });
  });
});
