/** Starfield background and mouse tilt for the orb. */
import { $ } from './dom.js';
export function setupEffects() {
  const canvas = $('sky'),
    context = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stars = [];
  const resize = () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    stars = Array.from({ length: 90 }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 1.6 + 0.4,
    }));
  };
  const draw = () => {
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#bfe9ff';
    stars.forEach((star) => {
      if (!still) star.y = (star.y + star.r * 0.15) % canvas.height;
      context.beginPath();
      context.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      context.fill();
    });
    if (!still) requestAnimationFrame(draw);
  };
  addEventListener('resize', () => {
    resize();
    if (still) draw();
  });
  addEventListener('pointermove', (event) => {
    const core = document.querySelector('.core');
    if (core && !still)
      core.style.transform = `rotateY(${(event.clientX / innerWidth - 0.5) * 35}deg) rotateX(${(0.5 - event.clientY / innerHeight) * 35}deg)`;
  });
  resize();
  draw();
}
