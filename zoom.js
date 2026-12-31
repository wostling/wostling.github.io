// Opens a picture full size when it is clicked. Without this, the link opens the image file.
// A link with the class "big" opens at actual size, and can be zoomed, moved around and downloaded, for drawings with small text.
const box = document.createElement('dialog');
box.setAttribute('aria-describedby', 'zoom-caption');
box.innerHTML = '<div tabindex="0"><img alt="" decoding="sync" draggable="false"></div><p id="zoom-caption"></p><button type="button" autofocus>Close</button> <button type="button" data-zoom=".6667" aria-label="Zoom out">−</button> <button type="button" data-zoom="1.5" aria-label="Zoom in">+</button> <a class="save" href="ev26-drawings.pdf" download>Download PDF</a>';
document.body.append(box);
const view = box.querySelector('div'), picture = box.querySelector('img'), caption = box.querySelector('p');

// Leave room for the caption and the Close button, however long the caption is.
const fit = () => box.open && box.style.setProperty('--rest', Math.ceil(box.scrollHeight - view.offsetHeight) + 2 + 'px');
addEventListener('resize', fit);

// Zooming a drawing: between the whole sheet and four times its actual size, keeping the point under the fingers or pointer still.
const limit = width => Math.min(picture.naturalWidth * 4, Math.max(width, Math.min(view.clientWidth, view.clientHeight * picture.naturalWidth / picture.naturalHeight)));
let pinch;   // the zoom in progress. It only stretches the picture, which is quick, and settle() then redraws it sharp
const stretch = (by, x, y) => {
  if (!pinch) {
    const r = picture.getBoundingClientRect();
    pinch = {width: r.width, u: (x - r.left) / r.width, v: (y - r.top) / r.height, x, y};
    picture.style.transformOrigin = `${x - r.left}px ${y - r.top}px`;
  }
  pinch.to = limit(pinch.width * by);
  pinch.dx = x - pinch.x;
  pinch.dy = y - pinch.y;
  picture.style.transform = `translate(${pinch.dx}px,${pinch.dy}px) scale(${pinch.to / pinch.width})`;
};
const settle = () => {
  if (!pinch) return;
  const {to, u, v, x, y, dx, dy} = pinch;
  pinch = null;
  picture.style.transform = '';
  picture.style.width = to + 'px';
  const r = picture.getBoundingClientRect();
  view.scrollBy({left: r.left + u * r.width - x - dx, top: r.top + v * r.height - y - dy, behavior: 'instant'});
};
const big = () => box.matches('.big');
const listen = (type, f) => box.addEventListener(type, e => big() && f(e), {passive: false});

// Touchpads: a pinch arrives as a wheel event with ctrlKey set, or as gesture events in Safari
let by = 1, timer, touching = false;
listen('wheel', e => {
  if (!e.ctrlKey) return;
  e.preventDefault();
  if (!pinch) by = 1;
  by *= Math.exp(-Math.max(-25, Math.min(25, e.deltaY)) / 100);
  stretch(by, e.clientX, e.clientY);
  by = pinch.to / pinch.width;
  clearTimeout(timer);
  timer = setTimeout(settle, 160);
});
listen('gesturestart', e => e.preventDefault());
listen('gesturechange', e => { e.preventDefault(); if (!touching) stretch(e.scale, e.clientX, e.clientY); });
listen('gestureend', e => { e.preventDefault(); if (!touching) settle(); });

// Touchscreens: two fingers zoom, and one finger scrolls as usual
let apart;
const fingers = ({touches: [a, b]}) => [Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2];
listen('touchstart', e => { if (e.touches.length === 2) { settle(); touching = true; [apart] = fingers(e); } });
listen('touchmove', e => {
  if (!touching || e.touches.length !== 2) return;
  e.preventDefault();
  const [now, x, y] = fingers(e);
  stretch(now / apart, x, y);
});
for (const end of ['touchend', 'touchcancel']) listen(end, e => { if (touching && e.touches.length < 2) { touching = false; settle(); } });

// Mice: drag to move around
view.addEventListener('pointerdown', e => { if (big() && e.pointerType === 'mouse' && e.button === 0 && e.target === picture) view.setPointerCapture(e.pointerId); });
view.addEventListener('pointermove', e => { if (view.hasPointerCapture(e.pointerId)) view.scrollBy({left: -e.movementX, top: -e.movementY, behavior: 'instant'}); });

box.addEventListener('click', e => {
  const button = e.target.closest('button'), r = view.getBoundingClientRect();
  if (button?.dataset.zoom) { settle(); stretch(+button.dataset.zoom, r.left + r.width / 2, r.top + r.height / 2); settle(); }
  else if (e.target === box || button || !big()) box.close();
});
document.addEventListener('click', e => {
  const link = e.target.closest('a.zoom');
  if (!link || !box.showModal || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const drawing = link.classList.contains('big');
  box.className = drawing ? 'zoombox big' : 'zoombox';
  picture.removeAttribute('src');   // or the last picture stays up until this one loads
  picture.style.width = '';
  picture.src = link.href;
  picture.alt = link.querySelector('img').alt;
  box.setAttribute('aria-label', picture.alt || 'Full size picture');
  caption.textContent = drawing ? 'Pinch or use the buttons to zoom. Scroll or drag to move around.' : link.nextElementSibling?.textContent ?? '';
  box.showModal();
  view.scrollTo(0, 0);
  picture.onload = () => { view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2; };
  fit();
});
