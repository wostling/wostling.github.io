// Opens a picture full size when it is clicked. Without this, the link opens the image file.
// A link with the class "big" opens at actual size and scrolls, for drawings with small text.
const box = document.createElement('dialog');
box.setAttribute('aria-label', 'Full size picture');
box.innerHTML = '<div tabindex="0"><img alt=""></div><p></p><button type="button" autofocus>Close</button>';
document.body.append(box);
const view = box.querySelector('div'), picture = box.querySelector('img'), caption = box.querySelector('p');

// Leave room for the caption and the Close button, however long the caption is.
const fit = () => box.open && box.style.setProperty('--rest', Math.ceil(box.scrollHeight - view.offsetHeight) + 2 + 'px');
addEventListener('resize', fit);

box.addEventListener('click', e => { if (e.target === box || e.target.closest('button') || !box.matches('.big')) box.close(); });
document.addEventListener('click', e => {
  const link = e.target.closest('a.zoom');
  if (!link || !box.showModal || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const big = link.classList.contains('big');
  box.className = big ? 'zoombox big' : 'zoombox';
  picture.removeAttribute('src');   // or the last picture stays up until this one loads
  picture.src = link.href;
  picture.alt = link.querySelector('img').alt;
  caption.textContent = big ? 'Scroll to move around the sheet.' : link.nextElementSibling?.textContent ?? '';
  box.showModal();
  view.scrollTo(0, 0);
  fit();
});
