// Publication filters, expandable author lists, and back-to-top navigation.
// Loaded with defer: the page markup is available before initialization.
(() => {
  const rows = [...document.querySelectorAll('.publication-row')];
  const filter = document.getElementById('tagFilter');
  const buttons = [...document.querySelectorAll('.tag-btn')];

  buttons.forEach(button => {
    const tag = button.dataset.tag;
    const count = tag === 'all'
      ? rows.length
      : rows.filter(row => row.dataset.tags.split(',').includes(tag)).length;
    const badge = document.createElement('span');
    badge.className = 'tag-count';
    badge.textContent = count;
    button.appendChild(badge);
  });

  rows.forEach((row, index) => {
    const title = row.querySelector('papertitle');
    if (!title) return;
    const titleContainer = title.closest('a') || title;
    const firstBreak = titleContainer.nextElementSibling;
    if (!firstBreak || firstBreak.tagName !== 'BR') return;
    let lastBreak = firstBreak.nextElementSibling;
    while (lastBreak && lastBreak.tagName !== 'BR') {
      lastBreak = lastBreak.nextElementSibling;
    }
    if (!lastBreak) return;

    const shell = document.createElement('div');
    shell.className = 'publication-authors-shell';
    const authors = document.createElement('div');
    authors.className = 'publication-authors';
    authors.id = `publication-authors-${index}`;
    while (firstBreak.nextSibling !== lastBreak) {
      authors.appendChild(firstBreak.nextSibling);
    }

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'publication-authors-toggle';
    toggle.textContent = '▶';
    toggle.setAttribute('aria-controls', authors.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Expand author list');
    toggle.title = 'Expand author list';
    shell.append(authors, toggle);
    firstBreak.before(shell);
    firstBreak.remove();
    lastBreak.remove();

    toggle.addEventListener('click', () => {
      const expanded = shell.classList.toggle('expanded');
      const label = expanded ? 'Collapse author list' : 'Expand author list';
      toggle.textContent = expanded ? '▼' : '▶';
      toggle.setAttribute('aria-expanded', String(expanded));
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
    });
  });

  function updateAuthorToggles() {
    document.querySelectorAll('.publication-authors-shell').forEach(shell => {
      const authors = shell.querySelector('.publication-authors');
      const toggle = shell.querySelector('.publication-authors-toggle');
      const wasExpanded = shell.classList.contains('expanded');
      if (wasExpanded) shell.classList.remove('expanded');
      const hasOverflow = authors.scrollHeight > authors.clientHeight + 1;
      if (wasExpanded) shell.classList.add('expanded');
      toggle.hidden = !hasOverflow;
    });
  }

  if (filter) {
    filter.addEventListener('click', event => {
      const button = event.target.closest('.tag-btn');
      if (!button) return;
      buttons.forEach(item => {
        item.classList.toggle('active', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      });
      const tag = button.dataset.tag;
      rows.forEach(row => {
        row.style.display = tag === 'all' || row.dataset.tags.split(',').includes(tag) ? '' : 'none';
      });
      requestAnimationFrame(updateAuthorToggles);
    });
  }
  updateAuthorToggles();
  let resizeFrame;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(updateAuthorToggles);
  }, { passive: true });

  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    const updateBackToTop = () => backToTop.classList.toggle('visible', window.scrollY > 300);
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    updateBackToTop();
  }
})();
