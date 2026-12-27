(() => {
  const grid = document.querySelector('.photo-grid');
  if (grid) {
    const gallery = grid.closest('.photo-collection');
    const toggle = gallery.querySelector('.photo-toggle');
    const buttons = Array.from(toggle.querySelectorAll('button'));
    function layout(view) {
      gallery.dataset.view = view;
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.viewChoice === view)));
      if (view === 'journal') {
        grid.querySelectorAll('img[data-full]').forEach(img => {
          img.src = img.dataset.full;
          img.removeAttribute('data-full');
        });
      }
    }
    toggle.hidden = false;
    buttons.forEach(b => b.addEventListener('click', () => {
      layout(b.dataset.viewChoice);
      try { sessionStorage.setItem('photos-view', gallery.dataset.view); } catch (_) {}
    }));
    try { if (sessionStorage.getItem('photos-view') === 'journal') layout('journal'); } catch (_) {}
  }

  const zoom = document.querySelector('.photo-zoom');
  if (!zoom) return;
  const dialog = document.querySelector('.photo-lightbox');
  if (typeof dialog.showModal === 'function') {
    zoom.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.querySelector('img').src = zoom.href;
      dialog.showModal();
    });
    dialog.addEventListener('click', event => {
      if (event.target === dialog || event.target.tagName === 'IMG') dialog.close();
    });
  }
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || dialog.open) return;
    const rel = { ArrowLeft: 'prev', ArrowRight: 'next' }[event.key];
    if (rel) document.querySelector('.photo-nav [rel="' + rel + '"]')?.click();
  });
})();
