// 1. Fold den faste menu ind eller ud.
const site = document.getElementById('site');
const collapse = document.getElementById('collapse');
// Ronja: knappen er udkommenteret, fordi forsiden bruger den fælles sidebar
if (collapse) collapse.addEventListener('click', () => {
  const closed = site.classList.toggle('menu-closed');
  collapse.setAttribute('aria-expanded', String(!closed));
  collapse.setAttribute('aria-label', closed ? 'Åbn menuen' : 'Fold menuen sammen');
  collapse.querySelector('span').textContent = closed ? '❯❯' : '❮❮';
});
// 2. Navigation sker med almindelige HTML-links (se index.html).
// 3. Foreløbig demo: farvevalg ændrer kun den viste forgrundsfarve.
// Den endelige funktion af paletten skal aftales med Sarah.
const swatches = document.querySelectorAll('.swatches button');
const preview = document.getElementById('primary-color');
swatches.forEach(button => {
  button.addEventListener('click', () => {
    preview.style.backgroundColor = button.dataset.color;
    swatches.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
});

// Vis bookingvinduet straks, når siden åbnes.
const booking = document.getElementById('booking-popover');
const bookingClose = document.getElementById('booking-close');
bookingClose.addEventListener('click', () => {
  booking.hidePopover();
});
booking.showPopover();

// Animer den originale ild med bølgende, kontinuerlige pixelbevægelser.
(() => {
  const canvas = booking.querySelector('.booking-fire-motion');
  const artwork = booking.querySelector('img');
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let original, frame, raf = 0;
  function render(time) {
    raf = 0;
    if (!booking.matches(':popover-open') || motion.matches) return;
    const t = time / 1000;
    const dst = frame.data, src = original.data;
    for (let x = 0; x < w; x++) {
      const edge = Math.min(1, x / 9, (w - 1 - x) / 9);
      const wave = edge * (3.4*Math.sin(x*.087+t*11) + 2.2*Math.sin(x*.171-t*15) + 1.5*Math.sin(x*.043+t*7));
      const sway = edge * (1.7*Math.sin(x*.049-t*9) + .8*Math.sin(x*.13+t*13));
      for (let y = 0; y < h; y++) {
        // Faste kanter og rolig bund; størst bevægelse ved flammespidserne.
        const envelope = Math.min(1,y/9,(h-1-y)/15) * (1-y/h*.6);
        const sx = Math.max(0,Math.min(w-1, x+sway*envelope));
        const sy = Math.max(0,Math.min(h-1, y+wave*envelope));
        const x0 = Math.floor(sx), y0 = Math.floor(sy);
        const x1 = Math.min(w-1,x0+1), y1 = Math.min(h-1,y0+1);
        const fx = sx-x0, fy = sy-y0;
        const a = (y0*w+x0)*4, b = (y0*w+x1)*4;
        const c = (y1*w+x0)*4, d = (y1*w+x1)*4;
        const i = (y*w+x)*4;
        for (let k=0;k<4;k++) dst[i+k] = (src[a+k]*(1-fx)+src[b+k]*fx)*(1-fy)+(src[c+k]*(1-fx)+src[d+k]*fx)*fy;
      }
    }
    ctx.putImageData(frame,0,0);
    raf = requestAnimationFrame(render);
  }
  function start() {
    if (!original || raf || motion.matches || !booking.matches(':popover-open')) return;
    raf = requestAnimationFrame(render);
  }
  function initialize() {
    ctx.drawImage(artwork,8,192,w,h,0,0,w,h);
    original = ctx.getImageData(0,0,w,h);
    frame = ctx.createImageData(w,h);
    start();
  }
  booking.addEventListener('toggle', start);
  motion.addEventListener('change', start);
  if (artwork.complete && artwork.naturalWidth) initialize();
  else artwork.addEventListener('load', initialize, {once:true});
})();


// På en touchskærm vises navnet ved første tryk; næste tryk følger linket.
const menuLinks = [...document.querySelectorAll('.nav-buttons a')];
let touchInput = false;
document.addEventListener('pointerdown', event => {
  touchInput = event.pointerType === 'touch';
  if (!event.target.closest('.nav-buttons a')) menuLinks.forEach(link => link.classList.remove('touch-label'));
}, {passive: true});
menuLinks.forEach(link => link.addEventListener('click', event => {
  if (touchInput && !link.classList.contains('touch-label')) {
    event.preventDefault();
    menuLinks.forEach(item => item.classList.toggle('touch-label', item === link));
  } else {
    menuLinks.forEach(item => item.classList.remove('touch-label'));
  }
}));
