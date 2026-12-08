(() => {
  'use strict';

  const dialog = document.querySelector('.tracker-dialog');
  const gallery = document.querySelector('.tracker-samples');
  if (!dialog || !gallery || typeof dialog.showModal !== 'function') return;

  const title = dialog.querySelector('h2');
  const fullImage = dialog.querySelector('a');
  const image = dialog.querySelector('img');
  let activePreview;

  gallery.addEventListener('click', (event) => {
    const link = event.target.closest('[data-preview]');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    activePreview = link;
    title.textContent = link.dataset.preview;
    image.alt = link.dataset.preview;
    image.src = link.href;
    fullImage.href = link.href;
    dialog.showModal();
  });

  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    activePreview?.focus({ preventScroll: true });
  });
})();
