const topBar = document.querySelector('.top');
const hero = document.querySelector('.hero');
const violin = hero.querySelector('.hero-art');
// Keep the warm paper in place until the entire WebP can be painted.
const artwork = new Image();
artwork.fetchPriority = 'high';
function revealArt() {
  if (!artwork.naturalWidth) return;
  violin.style.setProperty('--art', 'url("' + artwork.src + '")');
  hero.classList.add('art-ready');
}
artwork.onload = () => {
  if (artwork.decode) artwork.decode().then(revealArt, revealArt);
  else revealArt();
};
artwork.src = document.getElementById('hero-preload').href;
// The opening runs once. Without the class, switching language never replays it.
setTimeout(() => document.documentElement.classList.remove('opening'), 2000);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let queued = false;
let heroHeight = hero.offsetHeight;
let previousPosition = -1;
function drawStage() {
  queued = false;
  topBar.classList.toggle('pinned', scrollY > 20);
  const offset = motion.matches || innerWidth <= 820 ? 0 : Math.min(Math.max(scrollY, 0), heroHeight);
  if (offset === previousPosition) return;
  previousPosition = offset;
  // Keep the copy in the normal reading flow. Move the light and the violin separately.
  violin.style.setProperty('--shift', (offset * .085) + 'px');
  hero.style.setProperty('--light-y', (offset * -.15) + 'px');
  hero.style.setProperty('--light-x', (offset * -.085) + 'px');
}
function scheduleStage() {
  if (!queued) { queued = true; requestAnimationFrame(drawStage); }
}
function measureStage() {
  heroHeight = hero.offsetHeight;
  previousPosition = -1;
  scheduleStage();
}
addEventListener('scroll', scheduleStage, {passive:true});
addEventListener('resize', measureStage);
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(measureStage).observe(hero);
motion.addEventListener('change', scheduleStage);
drawStage();
