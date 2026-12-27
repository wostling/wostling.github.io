// Opens a picture full size when it is clicked. Without this, the link opens the image file.
// A link with the class "big" opens at actual size and scrolls, for drawings with small text.
const box = document.createElement('dialog');
box.setAttribute('aria-label', 'Full size picture');
box.innerHTML = '<div tabindex="0"><img alt=""></div><p></p><button type="button" autofocus>Close</button>';
document.body.append(box);
box.addEventListener('click', e => { if (e.target === box || e.target.closest('button') || !box.matches('.big')) box.close(); });
document.addEventListener('click', e => {
  const link = e.target.closest('a.zoom');
  if (!link || !box.showModal || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const big = link.classList.contains('big');
  box.className = big ? 'zoombox big' : 'zoombox';
  box.querySelector('img').src = link.href;
  box.querySelector('img').alt = link.querySelector('img').alt;
  box.querySelector('p').textContent = big ? 'Scroll to move around the sheet.' : link.nextElementSibling.textContent;
  box.showModal();
  box.querySelector('div').scrollTo(0, 0);
});
