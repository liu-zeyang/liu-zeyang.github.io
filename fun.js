(() => {
  'use strict';
  const links = [...document.querySelectorAll('.life-photo')];
  const viewer = document.createElement('dialog');
  if (!links.length || !viewer.showModal) return;
  const zh = document.documentElement.lang.startsWith('zh');
  const image = document.createElement('img');
  const controls = document.createElement('div');
  const original = document.createElement('a');
  let index = 0;

  function button(label, path, action) {
    const el = document.createElement('button');
    el.type = 'button';
    el.setAttribute('aria-label', label);
    el.innerHTML = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + path + '"/></svg>';
    el.addEventListener('click', action);
    return el;
  }

  function show(next) {
    index = (next + links.length) % links.length;
    const link = links[index];
    const name = link.querySelector('span').textContent;
    image.alt = link.querySelector('img').alt;
    image.src = link.href;
    original.href = link.href;
    original.textContent = (index + 1) + ' / ' + links.length + '  ·  ' + name + ' ↗';
    original.title = zh ? '查看原图' : 'Open full-size photo';
    original.setAttribute('aria-label', original.textContent + ' ' + original.title);
  }

  const close = button(zh ? '关闭照片' : 'Close photo', 'M5 5l14 14M19 5 5 19', () => viewer.close());
  const prev = button(zh ? '上一张' : 'Previous photo', 'M15 5l-7 7 7 7', () => show(index - 1));
  const next = button(zh ? '下一张' : 'Next photo', 'M9 5l7 7-7 7', () => show(index + 1));
  viewer.id = 'life-viewer';
  viewer.setAttribute('aria-label', zh ? '生活照片' : 'Photos');
  controls.className = 'life-controls';
  original.setAttribute('aria-live','polite');
  original.target = '_blank';
  original.rel = 'noopener';
  controls.append(prev, original, next);
  viewer.append(close, image, controls);
  document.body.append(viewer);

  links.forEach((link, i) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', e => {
      if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      show(i);
      viewer.showModal();
    });
  });
  viewer.addEventListener('click', e => {
    if (e.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') viewer.close();
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      show(index + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });
})();
