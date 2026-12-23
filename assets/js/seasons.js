(() => {
  const layer = document.getElementById('season-effects');
  const button = document.querySelector('.effects-toggle');
  if (!Element.prototype.animate || !window.ResizeObserver) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 1000px)');
  const key = 'vivaldi.effects';
  let enabled = true;
  let season;
  try {
    enabled = localStorage.getItem(key) !== 'off';
  } catch { /* The control also works without storage. */ }

  const random = (lo, hi) => lo + Math.random() * (hi - lo);
  const sizes = {
    blossom: [12, 21], petal: [6, 11], maple: [16, 28],
    snowflake: [14, 22], snow: [4, 8], firefly: [22, 40]
  };

  function shape(i) {
    if (season === 'Spring') return i % 3 === 1 ? 'petal' : 'blossom';
    if (season === 'Winter') return i % 3 === 0 ? 'snowflake' : 'snow';
    return season === 'Summer' ? 'firefly' : 'maple';
  }

  // Generate the path once. The browser interpolates position, tilt and light.
  function drift(kind, x, y, width, height, start) {
    const light = kind === 'firefly';
    const size = Math.min(width * .86, random(...sizes[kind]) * (compact.matches ? .82 : 1));
    const item = document.createElement('i');
    item.className = kind;
    item.style.width = size + 'px';
    item.style.height = (kind === 'petal' ? size * .58 : size) + 'px';
    const sway = Math.min((width - size) * .23, random(18, 48));
    const origin = x + random(sway, width - size - sway);
    const phase = random(0, Math.PI * 2);
    const spin = random(-240, 240);
    const turns = random(1.2, 2.5);
    const duration = Math.max(6500, height * random(17, 27)) * (light ? 1.5 : 1);
    const frames = [];
    for (let n = 0; n <= 40; n++) {
      const t = n / 40;
      const wind = phase + t * turns * Math.PI * 2;
      const left = origin + sway * (.8 * Math.sin(wind) + .2 * Math.sin(2.3 * wind));
      const down = light ? 1 - t + .045 * Math.sin(wind * 1.7) : t;
      const top = y + down * (height + size) - size;
      const angle = light ? 0 : spin * (t + 1) + 24 * Math.sin(wind);
      const tilt = kind === 'maple' || kind === 'petal' ? .8 + .2 * Math.cos(wind * 2) : 1;
      const fade = Math.min(1, t * 10, (1 - t) * 8);
      const opacity = fade * (light ? .62 + .37 * Math.sin(wind * 2) : .84);
      frames.push({transform: `translate(${left}px, ${top}px) rotate(${angle}deg) scaleX(${tilt})`, opacity});
    }
    layer.append(item);
    item.animate(frames, {duration, delay: -start * duration, iterations: Infinity});
  }

  function scatter(left, top, width, height, count) {
    if (width < 18 || height < 80) return;
    if (season === 'Winter') count *= 2;
    for (let i = 0; i < count; i++) {
      drift(shape(i), left, top, width, height, (i + random(.15, .85)) / count);
    }
  }

  function render() {
    layer.replaceChildren();
    button.hidden = reduced.matches;
    button.setAttribute('aria-pressed', String(enabled));
    button.title = enabled ? 'Hide seasonal animations' : 'Show seasonal animations';
    if (!season || !enabled || reduced.matches) return;

    const w = layer.clientWidth;
    const h = layer.clientHeight;
    const summer = season === 'Summer';
    if (compact.matches) {
      // Only the photo banner moves on narrow screens. Leave the portrait clear.
      const side = w / 2 - 78;
      const count = Math.min(7, Math.ceil(side / 50)) + (summer ? 1 : 0);
      scatter(0, 0, side, h, count);
      scatter(w - side, 0, side, h, count);
      return;
    }

    const header = document.querySelector('header').getBoundingClientRect();
    const lake = document.getElementById('scenery').getBoundingClientRect();
    if (summer) {
      const top = Math.max(lake.top, header.bottom);
      if (h - top < 140) scatter(0, lake.top, header.left, lake.height, 6);
      else scatter(0, top, lake.width * .86, h - top, 14);
    } else {
      const count = Math.min(8, Math.max(3, Math.round(header.left / 36)));
      scatter(0, 0, header.left, h, count);
      scatter(w - header.left, 0, header.left, h, count);
      scatter(header.left, header.bottom + 8, lake.width - header.left, h - header.bottom - 8, 4);
    }
  }

  button.addEventListener('click', () => {
    enabled = !enabled;
    try {
      localStorage.setItem(key, enabled ? 'on' : 'off');
    } catch { /* Keep this tab's setting. */ }
    render();
  });
  document.addEventListener('seasonchange', event => {
    season = event.detail;
    render();
  });
  reduced.addEventListener('change', render);
  new ResizeObserver(render).observe(layer);
})();
