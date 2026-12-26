(() => {
  const cards = document.querySelectorAll('[data-tilt]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  cards.forEach((card) => {
    const book = card.querySelector('.book-3d');
    if (!book || reduceMotion) return;
    const reset = () => { book.style.transform = 'rotateY(-22deg) rotateX(2deg)'; };
    card.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = -22 + (x - .5) * 25;
      const rotateX = 2 - (y - .5) * 12;
      book.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', reset);
    card.addEventListener('focusout', reset);
  });
})();
