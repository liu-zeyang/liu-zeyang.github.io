(() => {
  const links = [...document.querySelectorAll('#news .news-photo')];
  if (!links.length || !window.HTMLDialogElement) return;
  const zh = document.documentElement.lang.startsWith('zh');
  const dialog = document.createElement('dialog');
  if (!dialog.showModal) return;
  const picture = document.createElement('img');
  const label = document.createElement('div');
  const caption = document.createElement('span');
  const close = document.createElement('button');
  const original = document.createElement('a');
  dialog.id = 'photo-viewer';
  caption.id = 'photo-caption';
  dialog.setAttribute('aria-labelledby', caption.id);
  picture.alt = '';
  close.type = 'button';
  close.setAttribute('aria-label',zh ? '关闭照片' : 'Close photo');
  close.textContent = '×';
  original.textContent = zh ? '查看原图 ↗' : 'Full size ↗';
  original.target = '_blank';
  original.rel = 'noopener';
  label.append(caption,original);
  dialog.append(picture, label, close);
  document.body.append(dialog);
  for (const link of links) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      const thumb = link.querySelector('img');
      picture.src = link.href;
      picture.width = Number(thumb.getAttribute('width'));
      picture.height = Number(thumb.getAttribute('height'));
      original.href = link.href;
      caption.textContent = thumb.alt;
      dialog.showModal();
      document.documentElement.classList.add('show-photo');
      close.focus({preventScroll:true});
    });
  }
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => document.documentElement.classList.remove('show-photo'));
  document.addEventListener('keydown', (event) => {
    if (dialog.open && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') dialog.close();
  },true);
})();
