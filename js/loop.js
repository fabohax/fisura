document.addEventListener('DOMContentLoaded', function () {
  const frames = Array.from({ length: 10 }, (_, index) =>
    document.getElementById(String(index + 1))
  ).filter(Boolean);
  const fadeDuration = 1500;
  const frameDuration = 6000;
  let activeIndex = 0;

  if (!frames.length) return;

  frames.forEach((frame) => {
    frame.classList.add('hero-frame');
    frame.style.display = 'none';
    frame.style.opacity = '0';
  });

  function showNextFrame() {
    const frame = frames[activeIndex];
    frame.style.display = 'block';
    requestAnimationFrame(() => { frame.style.opacity = '1'; });

    window.setTimeout(() => {
      frame.style.opacity = '0';
      window.setTimeout(() => {
        frame.style.display = 'none';
        activeIndex = (activeIndex + 1) % frames.length;
        showNextFrame();
      }, fadeDuration);
    }, frameDuration - fadeDuration);
  }

  showNextFrame();
});
