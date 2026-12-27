// The chain tensioner drawing. The slider turns the 24-hole ring over the
// fixed 27-hole ring; the axle sits off-center, so turning it moves the axle.
for (const box of document.querySelectorAll('.mount')) {
  const input = box.querySelector('input');
  const out = box.querySelector('output');
  const ring = box.querySelector('.ring');
  const axle = box.querySelector('.axle');
  const chain = box.querySelector('.chain');
  const holes = [...ring.querySelectorAll('.hole')];
  const FRONT = { x: -320, y: 0, r: 48 }, REAR = 206, OFFSET = 34;

  const draw = () => {
    const step = +input.value;            // one step = 360 / lcm(24, 27) = 1.67 degrees
    const deg = step * 5 / 3;
    const a = Math.PI - deg * Math.PI / 180;
    const x = OFFSET * Math.cos(a), y = OFFSET * Math.sin(a);
    ring.setAttribute('transform', `rotate(${-deg})`);
    axle.setAttribute('transform', `translate(${x} ${y})`);

    // open-belt tangents between the two sprockets
    const dx = x - FRONT.x, dy = y - FRONT.y, d = Math.hypot(dx, dy);
    const tilt = Math.atan2(dy, dx), b = Math.acos((FRONT.r - REAR) / d);
    const at = (c, r, t) => `${(c.x + r * Math.cos(t)).toFixed(1)} ${(c.y + r * Math.sin(t)).toFixed(1)}`;
    const R = { x, y };
    chain.setAttribute('d', `M${at(FRONT, FRONT.r, tilt - b)}L${at(R, REAR, tilt - b)}` +
      `A${REAR} ${REAR} 0 1 1 ${at(R, REAR, tilt + b)}L${at(FRONT, FRONT.r, tilt + b)}` +
      `A${FRONT.r} ${FRONT.r} 0 0 1 ${at(FRONT, FRONT.r, tilt - b)}`);

    // a hole lines up when its angle is a multiple of 360 / 27; angles in 216ths of a turn
    holes.forEach((h, i) => h.classList.toggle('on', (((i * 9 - step) % 8) + 8) % 8 === 0));
    out.textContent = deg.toFixed(2) + '°';
  };

  input.addEventListener('input', draw);
  draw();
}
