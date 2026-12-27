// Opens a picture full size when it is clicked. Without this, the link opens the image file.
const box = document.createElement('dialog');
box.className = 'zoombox';
box.setAttribute('aria-label', 'Full size picture');
box.innerHTML = '<img alt=""><p></p><button type="button" autofocus>Close</button>';
document.body.append(box);
box.addEventListener('click', () => box.close());
document.addEventListener('click', e => {
  const link = e.target.closest('a.zoom');
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  box.querySelector('img').src = link.href;
  box.querySelector('img').alt = link.querySelector('img').alt;
  box.querySelector('p').textContent = link.nextElementSibling.textContent;
  box.showModal();
});
