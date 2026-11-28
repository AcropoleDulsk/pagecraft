import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

const root = createRoot(document.getElementById('root')!);

// Old editor stays reachable at ?legacy=1 while the new one grows.
if (new URLSearchParams(location.search).has('legacy')) {
  Promise.all([import('./legacy/App'), import('./legacy/styles.css')]).then(([m]) =>
    root.render(
      <StrictMode>
        <m.default />
      </StrictMode>
    )
  );
} else {
  Promise.all([import('./editor/Editor'), import('./editor/editor.css')]).then(([m]) =>
    root.render(
      <StrictMode>
        <m.default />
      </StrictMode>
    )
  );
}
