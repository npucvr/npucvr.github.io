(() => {
  const total = 28;
  const viewer = document.getElementById('slide-viewer');
  const image = document.getElementById('slide-image');
  const previous = document.getElementById('slide-prev');
  const next = document.getElementById('slide-next');
  const select = document.getElementById('slide-select');
  const full = document.getElementById('slide-fullscreen');
  const status = document.getElementById('slide-status');
  let current = 1;
  const source = number => `slides/preview/slide-${String(number).padStart(2, '0')}.png`;
  select.replaceChildren(...Array.from({length: total}, (_, i) => new Option(`${i + 1} / ${total}`, i + 1)));
  function show(number) {
    current = Math.max(1, Math.min(total, number));
    image.src = source(current);
    image.alt = `GRLA presentation, slide ${current} of ${total}`;
    select.value = String(current);
    previous.disabled = current === 1;
    next.disabled = current === total;
    status.textContent = `Slide ${current} of ${total}`;
    if (current < total) { const preload = new Image(); preload.src = source(current + 1); }
  }
  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  select.addEventListener('change', () => show(Number(select.value)));
  viewer.addEventListener('keydown', event => {
    if (event.target === select) return;
    const target = {ArrowLeft: current - 1, ArrowRight: current + 1, Home: 1, End: total}[event.key];
    if (target !== undefined) { event.preventDefault(); show(target); }
  });
  full.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement === viewer) await document.exitFullscreen();
      else if (viewer.requestFullscreen) await viewer.requestFullscreen();
      else window.open(image.src, '_blank', 'noopener');
    } catch { window.open(image.src, '_blank', 'noopener'); }
  });
  document.addEventListener('fullscreenchange', () => {
    full.textContent = document.fullscreenElement === viewer ? 'Exit full screen' : 'Full screen';
  });
  show(1);
})();
