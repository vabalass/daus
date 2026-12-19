/**
 * Category filter on the Project list. Menu links carry data-filter (a
 * Category value, '' for "Visi projektai"); list rows carry data-category.
 * The filter lives in ?kategorija=<value>: clicking a menu link pushes it,
 * loading or back/forward re-applies it. An unknown value shows every row.
 */
const PARAM = 'kategorija';

export function initCategoryFilter(): void {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('a[data-filter]')];
  const rows = [...document.querySelectorAll<HTMLElement>('[data-category]')];
  const known = new Set(links.map((a) => a.dataset.filter).filter(Boolean));

  const current = (): string => {
    const value = new URLSearchParams(location.search).get(PARAM) ?? '';
    return known.has(value) ? value : '';
  };

  const apply = (): void => {
    const category = current();
    for (const row of rows) row.hidden = category !== '' && row.dataset.category !== category;
    for (const a of links) {
      if (a.dataset.filter === category) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
  };

  for (const a of links) {
    a.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      if (a.href !== location.href) history.pushState(null, '', a.href);
      apply();
    });
  }
  addEventListener('popstate', apply);
  apply();
}
