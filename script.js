(function() {
  const setPos = (x, y) => {
    document.body.style.setProperty('--mx', x + 'px');
    document.body.style.setProperty('--my', y + 'px');
  };
  window.addEventListener('mousemove', (e) => setPos(e.clientX, e.clientY));
  window.addEventListener('touchmove', (e) => {
    const t = e.touches[0];
    if (t) setPos(t.clientX, t.clientY);
  }, { passive: true });
  document.getElementById('y').textContent = new Date().getFullYear();
})();