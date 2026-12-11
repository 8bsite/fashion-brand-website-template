// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene("opening", () => {
    const section = document.getElementById('opening');
    const panel = section.querySelector('.hero__panel');
    const ghost = section.querySelector('.hero__ghost');
    const lens = section.querySelector('.about__lens');
    const stack = section.querySelector('.about__stack');
    const front = section.querySelector('.about__card--front');
    const offset = node => { let x = 0, y = 0; while (node && node !== section) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent; } return { x, y }; };
    motionKit.measure(() => {
      const p = offset(panel), centre = offset(stack), w = panel.offsetWidth, h = panel.offsetHeight, cx = p.x + w / 2, cy = p.y + h / 2;
      motionKit.set(section, {
        '--opening-hw': `${w / 2}px`,
        '--opening-hh': `${h / 2}px`,
        '--opening-scale': front.offsetWidth * .94 / w,
        '--opening-dx': `${centre.x - front.offsetWidth * .12 - cx}px`,
        '--opening-dy': `${centre.y + front.offsetHeight * .1 - cy}px`,
        '--opening-swing': `${innerWidth > 760 ? innerWidth * .2 - cx : 0}px`
      });
      for (const copy of [ghost, lens]) { const o = offset(copy); motionKit.set(copy, { '--opening-ox': `${cx - o.x}px`, '--opening-oy': `${cy - o.y}px` }); }
    });
  });

  // scene-script:deal
  motionKit.scene("deal", () => {
    const list = document.querySelector('#collections .col__looks');
    const looks = [...list.querySelectorAll(':scope > .col__look')];
    motionKit.measure(() => looks.forEach(look => motionKit.set(look, {
      '--collections-pile-x': `${list.offsetWidth / 2 - (look.offsetLeft + look.offsetWidth / 2)}px`,
      '--collections-pile-y': `${looks[0].offsetHeight / 2 - (look.offsetTop + look.offsetHeight / 2)}px`
    })));
  });

  // scene-script:index
  motionKit.scene("index", () => {
    const section = document.getElementById('index');
    const list = section.querySelector('.idx__rows');
    const rows = [...list.querySelectorAll(':scope > .idx__row')];
    const preview = section.querySelector('.idx__preview');
    const shots = [...preview.querySelectorAll('.idx__shot')];
    if (!rows.length || !shots.length) return;
    let active = rows.findIndex(row => row.classList.contains('is-active'));
    if (active < 0) active = 0;
    let fromScroll = active, pointing = false, layer = shots.length, last = null;
    const place = () => motionKit.set(preview, { translate: `0 ${rows[active].offsetTop - rows[0].offsetTop}px` });
    const show = index => {
      if (index === active) return;
      rows[active].classList.remove('is-active');
      rows[index].classList.add('is-active');
      const shot = shots[index % shots.length];
      motionKit.set(shot, { 'z-index': ++layer, 'clip-path': 'inset(0% 0% 0% 0%)' });
      last?.cancel();
      const wipe = last = shot.animate({ clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'] }, { duration: 600, easing: 'cubic-bezier(0.76, 0, 0.24, 1)' });
      wipe.onfinish = () => shots.forEach(other => { if (other !== shot) motionKit.set(other, { 'clip-path': 'inset(0% 0% 100% 0%)' }); });
      motionKit.set(preview, { rotate: index % 2 ? '-8deg' : '8deg' });
      active = index;
      place();
    };
    motionKit.measure(place);
    motionKit.track(list, 'top 72%', 'bottom 42%', progress => { fromScroll = Math.min(rows.length - 1, Math.floor(progress * rows.length)); if (!pointing) show(fromScroll); });
    const enter = event => { const index = rows.indexOf(event.currentTarget); if (index > -1) { pointing = true; show(index); } };
    const leave = () => { pointing = false; show(fromScroll); };
    rows.forEach(row => { row.addEventListener('pointerenter', enter); row.addEventListener('focusin', enter); });
    list.addEventListener('pointerleave', leave);
    list.addEventListener('focusout', leave);
  });

  // scene-script:shutter
  motionKit.scene("shutter", () => {
    const photo = document.querySelector('#arrivals .arr__photo');
    const img = photo.querySelector(':scope > img');
    let strips = [];
    const build = count => {
      strips.forEach(strip => strip.remove());
      strips = Array.from({ length: count }, () => {
        const strip = document.createElement('div');
        strip.className = 'arr__strip';
        strip.setAttribute('aria-hidden', 'true');
        const copy = img.cloneNode();
        copy.alt = '';
        copy.removeAttribute('loading');
        copy.removeAttribute('fetchpriority');
        strip.append(copy);
        photo.append(strip);
        return strip;
      });
    };
    motionKit.measure(() => {
      const count = matchMedia('(min-width: 761px)').matches ? 5 : 3;
      if (strips.length !== count) build(count);
      const width = photo.offsetWidth, step = width / count;
      strips.forEach((strip, index) => motionKit.set(strip, { left: `${index * step}px`, width: `${Math.ceil(step) + 1}px` }));
      strips.forEach((strip, index) => motionKit.set(strip.firstChild, { width: `${width}px`, left: `${-index * step}px` }));
    });
  });

  // scene-script:stores
  motionKit.scene("stores", () => {
    const list = document.querySelector('#contact .ct__stores');
    const stores = [...list.querySelectorAll(':scope > .ct__store')];
    if (!stores.length) return;
    const bar = document.createElement('div');
    bar.className = 'ct__bar';
    bar.setAttribute('aria-hidden', 'true');
    list.append(bar);
    const out = t => 1 - (1 - t) ** 3, inOut = t => t < .5 ? 4 * t ** 3 : 1 - 4 * (1 - t) ** 3, into = t => t ** 3;
    let rows = [], steps = [];
    motionKit.measure(() => {
      const first = stores[0].offsetHeight, last = stores[stores.length - 1];
      rows = stores.map(store => ({ store, top: store.offsetTop, h: store.offsetHeight }));
      motionKit.set(bar, { height: `${first}px` });
      steps = [{ at: 0, length: .5, ease: out, y: [rows[0].top, rows[0].top], s: [0, 1] }];
      rows.slice(1).forEach((row, index) => steps.push({ at: 1 + index * 1.5, length: 1, ease: inOut, y: [rows[index].top, row.top], s: [rows[index].h / first, row.h / first] }));
      const end = rows[rows.length - 1];
      steps.push({ at: stores.length * 1.5 - .5, length: .5, ease: into, y: [end.top, last.offsetTop + last.offsetHeight], s: [end.h / first, 0] });
    });
    motionKit.track(list, 'top 72%', 'bottom 38%', progress => {
      const time = progress * stores.length * 1.5;
      const step = steps.findLast(item => time >= item.at) ?? steps[0];
      const t = step.ease(Math.min(1, (time - step.at) / step.length));
      const y = step.y[0] + (step.y[1] - step.y[0]) * t, scale = step.s[0] + (step.s[1] - step.s[0]) * t;
      motionKit.set(bar, { translate: `0 ${y}px`, scale: `1 ${scale}` });
      const middle = y + rows[0].h * scale / 2;
      rows.forEach(row => row.store.classList.toggle('is-lit', scale > .5 && middle >= row.top && middle < row.top + row.h));
    });
  });
}
