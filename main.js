(() => {
  const slides      = document.querySelectorAll('.slide');
  const progressBar = document.getElementById('progressBar');
  const counter     = document.getElementById('slideCounter');
  const prevBtn     = document.getElementById('prevBtn');
  const nextBtn     = document.getElementById('nextBtn');
  const dotsEl      = document.getElementById('dotsContainer');
  const total       = slides.length;
  let current       = 0;
  let isAnimating   = false;

  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(dot);
  });

  function updateUI() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
    counter.textContent = `${current + 1} / ${total}`;
    progressBar.style.width = `${((current + 1) / total) * 100}%`;
    prevBtn.classList.toggle('disabled', current === 0);
    nextBtn.classList.toggle('disabled', current === total - 1);
  }

  function goTo(index) {
    if (isAnimating || index === current || index < 0 || index >= total) return;
    isAnimating = true;

    const direction = index > current ? 1 : -1;
    const oldSlide  = slides[current];
    const newSlide  = slides[index];

    // Mark old as leaving
    oldSlide.classList.remove('active');
    oldSlide.classList.add('prev');

    // Prepare new slide off-screen
    newSlide.style.transform = direction > 0 ? 'translateX(60px)' : 'translateX(-60px)';
    newSlide.style.opacity   = '0';
    newSlide.style.transition = 'none';

    // Force reflow
    newSlide.offsetHeight; // eslint-disable-line no-unused-expressions

    // Animate in
    newSlide.style.transition = '';
    newSlide.classList.add('active');
    newSlide.style.transform = '';
    newSlide.style.opacity   = '';

    current = index;
    updateUI();

    setTimeout(() => {
      oldSlide.classList.remove('prev');
      oldSlide.style.transform = '';
      oldSlide.style.opacity   = '';
      isAnimating = false;
    }, 600);
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  // Button events
  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); next(); }
    if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')  { e.preventDefault(); prev(); }
    if (e.key === 'Home') goTo(0);
    if (e.key === 'End')  goTo(total - 1);
  });

  // Touch / swipe support
  let touchStartX = 0;
  document.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend',   e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
  });

  // Init
  slides[0].classList.add('active');
  updateUI();
})();
