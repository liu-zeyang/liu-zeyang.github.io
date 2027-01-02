(() => {
  const previews = document.querySelectorAll('#news .news-photo');
  const marks = document.querySelectorAll('.navbar .university-marks > span');
  if (!previews.length && !marks.length) return;
  const zh = document.documentElement.lang.startsWith('zh');
  const dialog = document.createElement('dialog');
  if (!dialog.showModal) {
    for (const preview of previews) {
      preview.addEventListener('click', () => window.open(preview.querySelector('img').src, '_blank', 'noopener'));
    }
    return;
  }
  const picture = document.createElement('img');
  const emblem = document.createElement('figure');
  emblem.className = 'university-marks';
  emblem.setAttribute('aria-hidden', 'true');
  const label = document.createElement('div');
  const caption = document.createElement('span');
  const close = document.createElement('button');
  const original = document.createElement('a');
  dialog.id = 'photo-viewer';
  caption.id = 'photo-caption';
  dialog.setAttribute('aria-labelledby', caption.id);
  picture.alt = '';
  close.type = 'button';
  close.setAttribute('aria-label',zh ? '关闭预览' : 'Close preview');
  close.textContent = '×';
  original.textContent = zh ? '查看原图 ↗' : 'Full size ↗';
  original.target = '_blank';
  original.rel = 'noopener';
  label.append(caption);
  document.body.append(dialog);
  function showPreview(item, title) {
    dialog.classList.toggle('emblem-viewer', item === emblem);
    caption.textContent = title;
    if (item === picture) label.append(original);
    else original.remove();
    dialog.replaceChildren(item, label, close);
    dialog.showModal();
    document.documentElement.classList.add('show-photo');
    close.focus({preventScroll:true});
  }
  // Leave static emblems intact when the browser lacks modal dialog support.
  for (const mark of marks) {
    const name = mark.querySelector('img').alt;
    const button = document.createElement('button');
    button.type = 'button';
    button.title = zh ? '放大' + name + '校徽' : 'Enlarge emblem of ' + name;
    button.setAttribute('aria-label', button.title);
    button.setAttribute('aria-haspopup', 'dialog');
    mark.removeAttribute('title');
    mark.replaceWith(button);
    button.append(mark);
    button.addEventListener('click', () => {
      // Keep the same shield crop in the header and the enlarged view.
      emblem.replaceChildren(mark.cloneNode(true));
      showPreview(emblem, name);
    });
  }
  for (const preview of previews) {
    preview.setAttribute('aria-haspopup', 'dialog');
    preview.addEventListener('click', () => {
      const thumb = preview.querySelector('img');
      picture.src = thumb.src;
      picture.width = Number(thumb.getAttribute('width'));
      picture.height = Number(thumb.getAttribute('height'));
      original.href = thumb.src;
      showPreview(picture, thumb.alt);
    });
  }
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || emblem.contains(event.target)) dialog.close();
  });
  dialog.addEventListener('close', () => document.documentElement.classList.remove('show-photo'));
  document.addEventListener('keydown', (event) => {
    if (dialog.open && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') dialog.close();
  },true);
})();
