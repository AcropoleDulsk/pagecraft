// Entry for the published page: inlined into the saved HTML as <script data-pcfx-runtime>.
// Does nothing inside the PageCraft editor (the canvas drives motion there).
import { createFx, type Fx } from './runtime';

declare global {
  interface Window {
    PagecraftFX?: Fx;
    __pcCanvas?: boolean;
  }
}

if (!window.PagecraftFX) {
  const fx = createFx();
  window.PagecraftFX = fx;
  const boot = () => {
    if (!window.__pcCanvas) fx.start();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
}
