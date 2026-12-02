// Mouse, touch and keyboard bridge. Coordinates land in the fixed 1280x800 design space, then the
// game decides whether a press belongs to a HUD control, a raised bed or the lantern post.
import { VIEW } from './config.js';

export function installInput(canvas, api) {
  const point = (event) => {
    const box = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - box.left) / box.width) * VIEW.width,
      y: ((event.clientY - box.top) / box.height) * VIEW.height,
    };
  };

  canvas.addEventListener('pointermove', (event) => {
    const p = point(event);
    api.hover(p.x, p.y);
    canvas.style.cursor = api.cursorAt(p.x, p.y) ? 'pointer' : 'default';
  });

  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    const p = point(event);
    api.click(p.x, p.y);
  });

  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const handled = api.key(event.key);
    if (handled) event.preventDefault();
  });

  canvas.addEventListener('contextmenu', (event) => event.preventDefault());
}
