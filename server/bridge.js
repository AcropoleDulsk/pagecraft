(function () {
  if (window.__PAGECRAFT_BRIDGE__) return;
  window.__PAGECRAFT_BRIDGE__ = true;

  let mode = 'edit'; // 'edit' | 'annotate' | 'preview'
  let uiLevel = 'simple'; // 'simple' | 'advanced'
  let selectedEl = null;
  let hoveredEl = null;
  let pins = [];
  let sectionNodes = [];
  let undoStack = [];
  let redoStack = [];
  let isInlineEditing = false;
  const originalSectionMap = new Map();
  const sectionVariantMap = new Map();
  let clipboardHtml = '';
  let effectClipboard = null;
  let uiPreviewBackup = null;
  let focusState = null; // { targetEl, placeholder, origStyle, snapshotHtml, zoom, testing }

  const styleEl = document.createElement('style');
  styleEl.setAttribute('data-pc-internal', 'true');
  styleEl.textContent = `
    .pc-overlay-box {
      position: fixed;
      pointer-events: none;
      z-index: 2147483640;
      box-sizing: border-box;
      transition: top 0.04s linear, left 0.04s linear, width 0.04s linear, height 0.04s linear;
    }
    .pc-hover-box {
      border: 1px dashed rgba(24, 24, 27, 0.5);
      background: rgba(24, 24, 27, 0.025);
      border-radius: 4px;
    }
    .pc-select-box {
      border: 1.5px solid #18181b;
      box-shadow: 0 0 0 1px rgba(255,255,255,0.9);
      border-radius: 4px;
    }
    .pc-tag-badge {
      position: absolute;
      top: -22px;
      left: -1px;
      background: #18181b;
      color: #fafafa;
      font-family: "Plus Jakarta Sans", system-ui, sans-serif;
      font-size: 11px;
      font-weight: 600;
      line-height: 1;
      padding: 4px 8px;
      border-radius: 4px;
      white-space: nowrap;
    }
    .pc-float-bar {
      position: fixed;
      z-index: 2147483644;
      display: none;
      align-items: center;
      gap: 2px;
      padding: 4px;
      border-radius: 9px;
      background: #18181b;
      color: #fafaf9;
      box-shadow: 0 10px 28px rgba(0,0,0,0.28), 0 0 0 1px rgba(255,255,255,0.12);
      font-family: "Plus Jakarta Sans", system-ui, sans-serif;
      pointer-events: auto;
    }
    .pc-float-btn {
      height: 28px;
      padding: 0 9px;
      border-radius: 6px;
      border: 0;
      background: transparent;
      color: #fafaf9;
      font-size: 12px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      cursor: pointer;
      white-space: nowrap;
    }
    .pc-float-btn:hover {
      background: rgba(255,255,255,0.14);
    }
    .pc-float-btn.is-danger:hover {
      background: rgba(220, 68, 68, 0.28);
      color: #fecaca;
    }
    .pc-float-sep {
      width: 1px;
      height: 16px;
      background: rgba(255,255,255,0.16);
      margin: 0 2px;
    }
    .pc-pin-layer {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 2147483642;
    }
    .pc-pin {
      position: fixed;
      width: 24px;
      height: 24px;
      margin-left: -12px;
      margin-top: -12px;
      border-radius: 999px;
      background: #18181b;
      color: #fafaf9;
      border: 2px solid #ffffff;
      box-shadow: 0 2px 8px rgba(0,0,0,0.28);
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 11px;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: auto;
      cursor: pointer;
    }
    .pc-pin.is-resolved {
      background: #52525b;
      opacity: 0.65;
    }
    [data-pc-hidden="true"] {
      opacity: 0.2 !important;
      outline: 1px dashed #71717a !important;
    }
    [data-pc-editing="true"] {
      outline: 2px solid #18181b !important;
      outline-offset: 2px !important;
      cursor: text !important;
    }
    [data-pc-locked="true"] {
      pointer-events: none !important;
    }
    .pc-focus-backdrop {
      position: fixed;
      inset: 0;
      z-index: 2147483600;
      background-color: #f4f3ef;
      background-image: repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(24,24,27,0.035) 10px, rgba(24,24,27,0.035) 11px);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: auto;
      padding: 64px 32px;
    }
    .pc-focus-stage {
      transition: transform 0.16s ease;
      transform-origin: center center;
      max-width: 92vw;
    }
  `;
  document.head.appendChild(styleEl);

  const hoverBox = document.createElement('div');
  hoverBox.className = 'pc-overlay-box pc-hover-box';
  hoverBox.setAttribute('data-pc-internal', 'true');
  hoverBox.style.display = 'none';

  // Magnetic snap guide lines (Figma-style alignment inside & outside cards)
  const snapLineV = document.createElement('div');
  snapLineV.setAttribute('data-pc-internal', 'true');
  snapLineV.style.cssText =
    'position:fixed;top:0;bottom:0;width:1px;background:#f43f5e;pointer-events:none;z-index:2147483645;display:none;box-shadow:0 0 0 0.5px rgba(244,63,94,0.35);';
  const snapLineH = document.createElement('div');
  snapLineH.setAttribute('data-pc-internal', 'true');
  snapLineH.style.cssText =
    'position:fixed;left:0;right:0;height:1px;background:#f43f5e;pointer-events:none;z-index:2147483645;display:none;box-shadow:0 0 0 0.5px rgba(244,63,94,0.35);';

  let snapEnabled = true;

  function hideSnapLines() {
    snapLineV.style.display = 'none';
    snapLineH.style.display = 'none';
  }

  function getSnapTargets(el) {
    const xs = [window.innerWidth / 2];
    const ys = [];
    const parent = el.parentElement;
    if (parent && parent !== document.body) {
      const pr = parent.getBoundingClientRect();
      const pcs = getComputedStyle(parent);
      const pl = parseFloat(pcs.paddingLeft) || 0;
      const prPad = parseFloat(pcs.paddingRight) || 0;
      const pt = parseFloat(pcs.paddingTop) || 0;
      const pb = parseFloat(pcs.paddingBottom) || 0;
      xs.push(pr.left, pr.left + pl, pr.left + pr.width / 2, pr.right - prPad, pr.right);
      ys.push(pr.top, pr.top + pt, pr.top + pr.height / 2, pr.bottom - pb, pr.bottom);
      Array.from(parent.children).forEach((sib) => {
        if (sib === el || isInternal(sib)) return;
        const sr = sib.getBoundingClientRect();
        if (sr.width < 4 || sr.height < 4) return;
        xs.push(sr.left, sr.left + sr.width / 2, sr.right);
        ys.push(sr.top, sr.top + sr.height / 2, sr.bottom);
      });
    }
    const sec = el.closest('[data-pc-sid]');
    if (sec && sec !== parent) {
      const sr = sec.getBoundingClientRect();
      xs.push(sr.left, sr.left + sr.width / 2, sr.right);
      ys.push(sr.top, sr.top + sr.height / 2, sr.bottom);
    }
    return { xs, ys };
  }

  function applyMagneticSnap(el, rawTx, rawTy, baseRect, baseTx, baseTy) {
    if (!snapEnabled) {
      hideSnapLines();
      return { tx: Math.round(rawTx), ty: Math.round(rawTy) };
    }
    const { xs, ys } = getSnapTargets(el);
    const dx = rawTx - baseTx;
    const dy = rawTy - baseTy;
    const curLeft = baseRect.left + dx;
    const curCenterX = baseRect.left + baseRect.width / 2 + dx;
    const curRight = baseRect.right + dx;
    const curTop = baseRect.top + dy;
    const curCenterY = baseRect.top + baseRect.height / 2 + dy;
    const curBottom = baseRect.bottom + dy;

    let bestDx = null;
    let bestLineX = null;
    const thresh = 8;
    for (const tx of xs) {
      for (const candidate of [curLeft, curCenterX, curRight]) {
        const diff = tx - candidate;
        if (Math.abs(diff) <= thresh && (bestDx === null || Math.abs(diff) < Math.abs(bestDx))) {
          bestDx = diff;
          bestLineX = tx;
        }
      }
    }

    let bestDy = null;
    let bestLineY = null;
    for (const ty of ys) {
      for (const candidate of [curTop, curCenterY, curBottom]) {
        const diff = ty - candidate;
        if (Math.abs(diff) <= thresh && (bestDy === null || Math.abs(diff) < Math.abs(bestDy))) {
          bestDy = diff;
          bestLineY = ty;
        }
      }
    }

    if (bestLineX !== null) {
      snapLineV.style.left = Math.round(bestLineX) + 'px';
      snapLineV.style.display = 'block';
    } else {
      snapLineV.style.display = 'none';
    }
    if (bestLineY !== null) {
      snapLineH.style.top = Math.round(bestLineY) + 'px';
      snapLineH.style.display = 'block';
    } else {
      snapLineH.style.display = 'none';
    }

    return {
      tx: Math.round(rawTx + (bestDx || 0)),
      ty: Math.round(rawTy + (bestDy || 0)),
    };
  }

  const selectBox = document.createElement('div');
  selectBox.className = 'pc-overlay-box pc-select-box';
  selectBox.setAttribute('data-pc-internal', 'true');
  selectBox.style.display = 'none';
  const selectBadge = document.createElement('div');
  selectBadge.className = 'pc-tag-badge';
  selectBox.appendChild(selectBadge);

  // Visual resize handles (left edge, right edge, bottom-right corner)
  const resizeRight = document.createElement('div');
  resizeRight.setAttribute('data-pc-internal', 'true');
  resizeRight.title = 'Arraste para ajustar largura';
  resizeRight.style.cssText =
    'position:absolute;top:50%;right:-5px;width:9px;height:28px;transform:translateY(-50%);background:#fff;border:1.5px solid #18181b;border-radius:99px;cursor:ew-resize;pointer-events:auto;box-shadow:0 1px 4px rgba(0,0,0,0.25);';
  selectBox.appendChild(resizeRight);

  const resizeLeft = document.createElement('div');
  resizeLeft.setAttribute('data-pc-internal', 'true');
  resizeLeft.title = 'Arraste para ajustar largura';
  resizeLeft.style.cssText =
    'position:absolute;top:50%;left:-5px;width:9px;height:28px;transform:translateY(-50%);background:#fff;border:1.5px solid #18181b;border-radius:99px;cursor:ew-resize;pointer-events:auto;box-shadow:0 1px 4px rgba(0,0,0,0.25);';
  selectBox.appendChild(resizeLeft);

  const resizeCorner = document.createElement('div');
  resizeCorner.setAttribute('data-pc-internal', 'true');
  resizeCorner.title = 'Arraste para redimensionar';
  resizeCorner.style.cssText =
    'position:absolute;bottom:-6px;right:-6px;width:12px;height:12px;background:#fff;border:2px solid #18181b;border-radius:3px;cursor:nwse-resize;pointer-events:auto;box-shadow:0 1px 4px rgba(0,0,0,0.25);';
  selectBox.appendChild(resizeCorner);

  const resizeBottom = document.createElement('div');
  resizeBottom.setAttribute('data-pc-internal', 'true');
  resizeBottom.title = 'Arraste para aumentar ou diminuir a altura';
  resizeBottom.style.cssText =
    'position:absolute;bottom:-5px;left:50%;width:44px;height:8px;transform:translateX(-50%);background:#fff;border:1.5px solid #18181b;border-radius:99px;cursor:ns-resize;pointer-events:auto;box-shadow:0 1px 4px rgba(0,0,0,0.25);';
  selectBox.appendChild(resizeBottom);

  function resizeElementWidthSafe(el, targetW) {
    if (!el || el === document.body) return;
    const clampedW = Math.max(64, Math.min(1400, Math.round(targetW)));
    const parent = el.parentElement;
    const pcs = parent ? getComputedStyle(parent) : null;
    const isMultiLayout =
      parent &&
      parent !== document.body &&
      (pcs.display.includes('grid') || pcs.display.includes('flex')) &&
      Array.from(parent.children).filter((c) => !isInternal(c) && getComputedStyle(c).display !== 'none').length > 1;

    if (isMultiLayout) {
      if (!el.getAttribute('data-pc-slot-w')) {
        el.setAttribute('data-pc-slot-w', String(Math.round(el.getBoundingClientRect().width)));
      }
      const slotW = Math.max(64, parseFloat(el.getAttribute('data-pc-slot-w') || '300'));
      el.style.boxSizing = 'border-box';
      if (clampedW <= slotW) {
        // Shrink cleanly inside its own cell without shifting neighbors
        el.style.width = clampedW + 'px';
        el.style.maxWidth = '100%';
        el.style.justifySelf = 'center';
        applyElementTransform(el, { scale: 1 }, false);
      } else {
        // Grow as an isolated layer (scale) so sibling cards NEVER get pushed sideways!
        el.style.width = slotW + 'px';
        el.style.maxWidth = '100%';
        el.style.position = 'relative';
        el.style.zIndex = '12';
        const ratio = Math.max(1, Math.min(1.6, Number((clampedW / slotW).toFixed(2))));
        applyElementTransform(el, { scale: ratio }, false);
      }
    } else {
      el.style.boxSizing = 'border-box';
      el.style.width = clampedW + 'px';
      el.style.maxWidth = '100%';
    }
  }

  let resizeDrag = null;
  function startResize(e, kind) {
    if (!selectedEl) return;
    e.preventDefault();
    e.stopPropagation();
    pushUndo();
    const r = selectedEl.getBoundingClientRect();
    const curScale = parseFloat(selectedEl.getAttribute('data-pc-scale') || '1') || 1;
    resizeDrag = {
      el: selectedEl,
      kind,
      startX: e.clientX,
      startY: e.clientY,
      startW: r.width,
      startH: r.height,
      startScale: curScale,
      is3d: detectIs3d(selectedEl),
    };
  }
  resizeRight.addEventListener('mousedown', (e) => startResize(e, 'right'));
  resizeLeft.addEventListener('mousedown', (e) => startResize(e, 'left'));
  resizeCorner.addEventListener('mousedown', (e) => startResize(e, 'corner'));
  resizeBottom.addEventListener('mousedown', (e) => startResize(e, 'bottom'));

  window.addEventListener('mousemove', (e) => {
    if (!resizeDrag) return;
    const dx = e.clientX - resizeDrag.startX;
    const dy = e.clientY - resizeDrag.startY;
    const el = resizeDrag.el;
    if (resizeDrag.kind === 'bottom') {
      const nextH = Math.max(48, Math.round(resizeDrag.startH + dy));
      el.style.minHeight = nextH + 'px';
    } else if (resizeDrag.kind === 'corner' && resizeDrag.is3d) {
      const nextScale = Math.max(0.45, Math.min(1.6, Number((resizeDrag.startScale + dx / 260).toFixed(2))));
      applyElementTransform(el, { scale: nextScale }, false);
    } else if (resizeDrag.kind === 'right' || resizeDrag.kind === 'left') {
      const delta = resizeDrag.kind === 'right' ? dx : -dx;
      const nextW = Math.max(64, Math.round(resizeDrag.startW + delta));
      resizeElementWidthSafe(el, nextW);
    } else if (resizeDrag.kind === 'corner') {
      const nextW = Math.max(64, Math.round(resizeDrag.startW + dx));
      const nextH = Math.max(32, Math.round(resizeDrag.startH + dy));
      resizeElementWidthSafe(el, nextW);
      el.style.minHeight = nextH + 'px';
    }
    updateBoxes();
  });

  window.addEventListener('mouseup', () => {
    if (!resizeDrag) return;
    resizeDrag = null;
    hideSnapLines();
    notifyDirty();
  });

  const dragHandle = document.createElement('button');
  dragHandle.type = 'button';
  dragHandle.setAttribute('data-pc-internal', 'true');
  dragHandle.title = 'Desprender e mover livremente com snap';
  dragHandle.textContent = '✥ Mover';
  dragHandle.style.cssText =
    'position:absolute;bottom:-28px;left:0;background:#18181b;color:#fafafa;border:0;border-radius:4px;padding:3px 7px;font:600 10.5px "Plus Jakarta Sans",sans-serif;cursor:grab;pointer-events:auto;box-shadow:0 2px 6px rgba(0,0,0,0.22);';
  selectBox.appendChild(dragHandle);

  let draggingMove = null;
  dragHandle.addEventListener('mousedown', (e) => {
    if (!selectedEl) return;
    e.preventDefault();
    e.stopPropagation();
    pushUndo();
    selectedEl.setAttribute('data-pc-free', 'true');
    const curTx = parseFloat(selectedEl.getAttribute('data-pc-tx') || '0') || 0;
    const curTy = parseFloat(selectedEl.getAttribute('data-pc-ty') || '0') || 0;
    draggingMove = {
      startX: e.clientX,
      startY: e.clientY,
      baseTx: curTx,
      baseTy: curTy,
      baseRect: selectedEl.getBoundingClientRect(),
    };
    dragHandle.style.cursor = 'grabbing';
  });

  window.addEventListener('mousemove', (e) => {
    if (!draggingMove || !selectedEl) return;
    const rawTx = draggingMove.baseTx + (e.clientX - draggingMove.startX);
    const rawTy = draggingMove.baseTy + (e.clientY - draggingMove.startY);
    const snapped = applyMagneticSnap(selectedEl, rawTx, rawTy, draggingMove.baseRect, draggingMove.baseTx, draggingMove.baseTy);
    applyElementTransform(selectedEl, snapped, false);
    updateBoxes();
  });

  window.addEventListener('mouseup', () => {
    if (!draggingMove) return;
    draggingMove = null;
    dragHandle.style.cursor = 'grab';
    hideSnapLines();
    notifyDirty();
  });

  const floatBar = document.createElement('div');
  floatBar.className = 'pc-float-bar';
  floatBar.setAttribute('data-pc-internal', 'true');

  const pinLayer = document.createElement('div');
  pinLayer.className = 'pc-pin-layer';
  pinLayer.setAttribute('data-pc-internal', 'true');

  // Freehand Sketch Overlay Canvas (Pencil tool for AI requests)
  const sketchCanvas = document.createElement('canvas');
  sketchCanvas.setAttribute('data-pc-internal', 'true');
  sketchCanvas.style.cssText =
    'position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483644;display:none;cursor:crosshair;touch-action:none;';
  let sketchColor = '#ef4444';
  let sketchStrokes = [];
  let activeStroke = null;

  function resizeSketchCanvas() {
    const dpr = window.devicePixelRatio || 1;
    sketchCanvas.width = Math.round(window.innerWidth * dpr);
    sketchCanvas.height = Math.round(window.innerHeight * dpr);
    redrawSketch();
  }

  function redrawSketch() {
    const ctx = sketchCanvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    sketchStrokes.forEach((st) => {
      if (st.points.length < 2) return;
      ctx.strokeStyle = st.color;
      ctx.lineWidth = st.width;
      ctx.beginPath();
      ctx.moveTo(st.points[0].x, st.points[0].y);
      for (let i = 1; i < st.points.length; i++) {
        ctx.lineTo(st.points[i].x, st.points[i].y);
      }
      ctx.stroke();
    });
  }

  sketchCanvas.addEventListener('pointerdown', (e) => {
    if (mode !== 'sketch') return;
    e.preventDefault();
    sketchCanvas.setPointerCapture(e.pointerId);
    activeStroke = { color: sketchColor, width: 3.5, points: [{ x: e.clientX, y: e.clientY }] };
    sketchStrokes.push(activeStroke);
    redrawSketch();
  });

  sketchCanvas.addEventListener('pointermove', (e) => {
    if (!activeStroke || mode !== 'sketch') return;
    activeStroke.points.push({ x: e.clientX, y: e.clientY });
    redrawSketch();
  });

  sketchCanvas.addEventListener('pointerup', () => {
    if (!activeStroke) return;
    activeStroke = null;
    post('SKETCH_UPDATED', { strokeCount: sketchStrokes.length });
  });

  // Direct click-and-drag ONLY when element is explicitly DETACHED (data-pc-free="true")
  let directDrag = null;
  document.addEventListener(
    'mousedown',
    (e) => {
      if (mode !== 'edit' || isInlineEditing || e.button !== 0) return;
      const target = e.target;
      if (isInternal(target)) return;
      if (!selectedEl || !selectedEl.contains(target) || selectedEl === document.body) return;
      if (selectedEl.hasAttribute('data-pc-sid')) return;
      if (selectedEl.getAttribute('data-pc-free') !== 'true') return; // Locked in flow unless detached!
      if (focusState && selectedEl === focusState.targetEl) return;
      const curTx = parseFloat(selectedEl.getAttribute('data-pc-tx') || '0') || 0;
      const curTy = parseFloat(selectedEl.getAttribute('data-pc-ty') || '0') || 0;
      directDrag = {
        el: selectedEl,
        startX: e.clientX,
        startY: e.clientY,
        baseTx: curTx,
        baseTy: curTy,
        baseRect: selectedEl.getBoundingClientRect(),
        moved: false,
      };
    },
    true
  );

  window.addEventListener('mousemove', (e) => {
    if (!directDrag) return;
    const dx = e.clientX - directDrag.startX;
    const dy = e.clientY - directDrag.startY;
    if (!directDrag.moved && Math.hypot(dx, dy) < 5) return;
    if (!directDrag.moved) {
      directDrag.moved = true;
      pushUndo();
    }
    const rawTx = directDrag.baseTx + dx;
    const rawTy = directDrag.baseTy + dy;
    const snapped = applyMagneticSnap(directDrag.el, rawTx, rawTy, directDrag.baseRect, directDrag.baseTx, directDrag.baseTy);
    applyElementTransform(directDrag.el, snapped, false);
    updateBoxes();
  });

  window.addEventListener('mouseup', () => {
    if (!directDrag) return;
    const wasMoved = directDrag.moved;
    directDrag = null;
    hideSnapLines();
    if (wasMoved) {
      notifyDirty();
    }
  });

  function ensureOverlaysMounted() {
    if (!hoverBox.parentNode) document.body.appendChild(hoverBox);
    if (!snapLineV.parentNode) document.body.appendChild(snapLineV);
    if (!snapLineH.parentNode) document.body.appendChild(snapLineH);
    if (!selectBox.parentNode) document.body.appendChild(selectBox);
    if (!floatBar.parentNode) document.body.appendChild(floatBar);
    if (!pinLayer.parentNode) document.body.appendChild(pinLayer);
    if (!sketchCanvas.parentNode) document.body.appendChild(sketchCanvas);
  }

  function isInternal(el) {
    if (!el || el.nodeType !== 1) return true;
    return !!el.closest('[data-pc-internal="true"]');
  }

  function post(type, payload) {
    window.parent.postMessage({ source: 'pagecraft-bridge', type, payload }, '*');
  }

  function rgbToHex(rgb) {
    if (!rgb || rgb === 'transparent' || rgb === 'rgba(0, 0, 0, 0)') return '';
    const m = rgb.match(/\d+/g);
    if (!m || m.length < 3) return '';
    return (
      '#' +
      m
        .slice(0, 3)
        .map((n) => parseInt(n, 10).toString(16).padStart(2, '0'))
        .join('')
    );
  }

  function getFriendlyElementName(el) {
    if (!el) return 'Elemento';
    if (detectIs3d(el)) return 'Elemento 3D';
    const tag = el.tagName.toLowerCase();
    if (el.hasAttribute('data-pc-sid')) return 'Seção';
    if (tag === 'h1') return 'Título principal';
    if (tag === 'h2' || tag === 'h3' || tag === 'h4') return 'Subtítulo';
    if (tag === 'p') return 'Parágrafo';
    if (tag === 'a' || tag === 'button') return 'Botão / Link';
    if (tag === 'img' || tag === 'svg') return 'Imagem / Ícone';
    if (tag === 'header' || tag === 'nav') return 'Menu do topo';
    if (tag === 'footer') return 'Rodapé';
    if (tag === 'ul' || tag === 'ol') return 'Lista';
    if (tag === 'li') return 'Item da lista';
    const parent = el.parentElement;
    if (parent) {
      const pcs = getComputedStyle(parent);
      if ((pcs.display === 'grid' || pcs.display === 'flex') && parent.children.length >= 2) {
        return 'Card / Bloco';
      }
    }
    return 'Bloco';
  }

  function getCssSelector(el) {
    if (!el || el.nodeType !== 1) return '';
    if (el.id) return '#' + CSS.escape(el.id);
    const parts = [];
    let cur = el;
    while (cur && cur.nodeType === 1 && cur !== document.body && parts.length < 4) {
      let part = cur.tagName.toLowerCase();
      if (cur.id) {
        parts.unshift('#' + CSS.escape(cur.id));
        break;
      }
      const cls = [...cur.classList].filter((c) => !c.startsWith('pc-')).slice(0, 2);
      if (cls.length) part += '.' + cls.map((c) => CSS.escape(c)).join('.');
      else if (cur.parentElement) {
        const siblings = [...cur.parentElement.children].filter((s) => s.tagName === cur.tagName);
        if (siblings.length > 1) {
          part += ':nth-of-type(' + (siblings.indexOf(cur) + 1) + ')';
        }
      }
      parts.unshift(part);
      cur = cur.parentElement;
    }
    return parts.join(' > ');
  }

  function getSectionLabel(el, idx) {
    const tag = el.tagName.toLowerCase();
    const aria = el.getAttribute('aria-label');
    if (aria) return aria.slice(0, 38);
    const heading = el.querySelector('h1, h2, h3');
    if (heading && heading.textContent.trim()) {
      return heading.textContent.trim().replace(/\s+/g, ' ').slice(0, 38);
    }
    if (tag === 'header') return 'Menu do topo';
    if (tag === 'footer') return 'Rodapé';
    if (el.id) return el.id.replace(/[-_]/g, ' ');
    return 'Seção ' + (idx + 1);
  }

  const KIND_LABELS = {
    header: 'Cabeçalho / Menu',
    hero: 'Abertura / Hero',
    cards: 'Grade / Cards',
    pricing: 'Planos / Preços',
    faq: 'Dúvidas / FAQ',
    footer: 'Rodapé',
    generic: 'Seção',
  };

  function getVariantsForKind(kind) {
    if (kind === 'header') {
      return [
        { id: 'original', label: 'Original', description: 'Mantém o cabeçalho original da página' },
        { id: 'glass-bar', label: 'Vidro translúcido', description: 'Fundo fosco com desfoque suave e borda 1px' },
        { id: 'floating-pill', label: 'Flutuante em cápsula', description: 'Cabeçalho arredondado com respiro no topo' },
        { id: 'dark-bar', label: 'Faixa escura', description: 'Fundo escuro contrastante preservando seus links' },
        { id: 'compact-clean', label: 'Compacto limpo', description: 'Altura enxuta com linha inferior discreta' },
      ];
    }
    if (kind === 'hero') {
      return [
        { id: 'original', label: 'Original', description: 'Layout original da abertura' },
        { id: 'centered', label: 'Centralizado', description: 'Título, texto e botões centralizados' },
        { id: 'left-aligned', label: 'Alinhado à esquerda', description: 'Leitura editorial alinhada à esquerda' },
        { id: 'framed-card', label: 'Moldura em destaque', description: 'Bloco arredondado com borda sutil' },
      ];
    }
    if (kind === 'cards' || kind === 'pricing') {
      return [
        { id: 'original', label: 'Original', description: 'Grade original da seção' },
        { id: 'cols-2', label: '2 colunas amplas', description: 'Cards maiores lado a lado' },
        { id: 'cols-3', label: '3 colunas', description: 'Três cards equilibrados na linha' },
        { id: 'list', label: 'Lista vertical', description: 'Um bloco abaixo do outro' },
      ];
    }
    if (kind === 'footer') {
      return [
        { id: 'original', label: 'Original', description: 'Rodapé original' },
        { id: 'dark-band', label: 'Faixa escura', description: 'Fundo escuro contrastante com texto claro' },
        { id: 'minimal-row', label: 'Compacto', description: 'Rodapé enxuto com padding reduzido' },
      ];
    }
    return [];
  }

  function detectSectionKind(el) {
    const tag = el.tagName.toLowerCase();
    const idCls = ((el.id || '') + ' ' + (el.className || '')).toLowerCase();
    if (tag === 'header' || /\b(nav|topbar|header)\b/.test(idCls)) return 'header';
    if (tag === 'footer' || /\b(foot|footer)\b/.test(idCls)) return 'footer';
    if (/\b(hero|inicio)\b/.test(idCls) || el.querySelector('h1')) return 'hero';
    if (/\b(pric|preco|plan)\b/.test(idCls)) return 'pricing';
    if (/\b(faq|duvida)\b/.test(idCls) || el.querySelector('details')) return 'faq';
    const hasGrid = [...el.querySelectorAll('*')].some((c) => {
      const cs = getComputedStyle(c);
      return cs.display === 'grid' && c.children.length >= 2;
    });
    if (hasGrid) return 'cards';
    return 'generic';
  }

  // "Design DNA": a compact, deterministic summary of how this page actually looks,
  // read from computed styles at request time (0 tokens to build, ~200 to send).
  function buildDesignDna() {
    const vis = (el) => {
      if (isInternal(el)) return false;
      const r = el.getBoundingClientRect();
      return r.width > 4 && r.height > 4;
    };
    const top = (map, n) =>
      [...map.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, n)
        .map(([k]) => k);
    const bump = (map, k, w = 1) => k && map.set(k, (map.get(k) || 0) + w);
    const px = (v) => Math.round(parseFloat(v) || 0);
    const lines = [];

    const typo = (sel, label) => {
      const el = [...document.querySelectorAll(sel)].find(vis);
      if (!el) return;
      const cs = getComputedStyle(el);
      const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
      const ls = cs.letterSpacing === 'normal' ? '' : ` · tracking ${cs.letterSpacing}`;
      lines.push(`${label}: ${fam} ${px(cs.fontSize)}px/${cs.fontWeight}${ls}`);
    };
    typo('h1', 'H1');
    typo('h2', 'H2');
    typo('p', 'Texto');

    const btn = [...document.querySelectorAll('a.btn, button, .btn, [class*="button"], a[class*="cta"]')].filter(vis).slice(0, 2);
    btn.forEach((el, i) => {
      const cs = getComputedStyle(el);
      const bg = cs.backgroundImage !== 'none' ? 'gradiente' : rgbToHex(cs.backgroundColor) || 'transparente';
      const border = px(cs.borderTopWidth) ? ` · borda ${px(cs.borderTopWidth)}px ${rgbToHex(cs.borderTopColor)}` : '';
      const sh = cs.boxShadow !== 'none' ? ' · com sombra' : '';
      lines.push(
        `Botão ${i + 1}: fundo ${bg} · texto ${rgbToHex(cs.color)} · raio ${px(cs.borderTopLeftRadius)}px · padding ${px(cs.paddingTop)}/${px(cs.paddingLeft)}px · peso ${cs.fontWeight}${border}${sh}`
      );
    });

    const radii = new Map();
    const shadows = new Map();
    const bgs = new Map();
    const inks = new Map();
    const all = [...document.body.querySelectorAll('*')].slice(0, 1500);
    all.forEach((el) => {
      if (!vis(el)) return;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const area = Math.min(40, (r.width * r.height) / 20000);
      const hasBox = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || px(cs.borderTopWidth) > 0 || cs.boxShadow !== 'none';
      if (hasBox && px(cs.borderTopLeftRadius) > 0 && r.width > 120) bump(radii, px(cs.borderTopLeftRadius) + 'px');
      if (cs.boxShadow !== 'none' && r.width > 80) bump(shadows, cs.boxShadow.replace(/rgba?\([^)]*\)/g, (c) => rgbToHex(c) || c));
      if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)') bump(bgs, rgbToHex(cs.backgroundColor), area + 1);
      if (el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) bump(inks, rgbToHex(cs.color));
    });
    if (radii.size) lines.push(`Raios de card mais usados: ${top(radii, 3).join(', ')}`);
    if (shadows.size) lines.push(`Sombra típica: ${top(shadows, 1)[0].slice(0, 90)}`);
    if (bgs.size) lines.push(`Fundos mais usados: ${top(bgs, 5).join(', ')}`);
    if (inks.size) lines.push(`Cores de texto: ${top(inks, 4).join(', ')}`);

    const pads = [...document.querySelectorAll('section')]
      .filter(vis)
      .map((el) => px(getComputedStyle(el).paddingTop))
      .filter((n) => n > 0)
      .sort((a, b) => a - b);
    if (pads.length) lines.push(`Respiro das seções: ~${pads[Math.floor(pads.length / 2)]}px vertical`);

    const usesGradient = all.some((el) => vis(el) && getComputedStyle(el).backgroundImage.includes('gradient'));
    lines.push(`Gradientes na página: ${usesGradient ? 'sim' : 'não'}`);
    return lines.join('\n');
  }

  function readPagePalette() {
    const cs = getComputedStyle(document.body);
    const rootCs = getComputedStyle(document.documentElement);
    const pickVar = (names) => {
      for (const n of names) {
        const v = rootCs.getPropertyValue(n).trim();
        if (v) return v;
      }
      return '';
    };
    const bg = rgbToHex(cs.backgroundColor) || '#FAF6F2';
    const ink = rgbToHex(cs.color) || '#1E1916';
    const accent =
      pickVar(['--brown', '--cypress-800', '--cypress-900', '--accent', '--primary', '--brand']) || ink;
    const font = cs.fontFamily || 'system-ui, sans-serif';
    return { bg, ink, accent, font };
  }

  function extractHeaderData(el) {
    const logoEl = el.querySelector('.logo, [class*="logo"], [class*="brand"]') || el.querySelector('a');
    const logoHref = logoEl?.getAttribute('href') || '#';
    const logoSvg = logoEl?.querySelector('svg')?.outerHTML || '';
    const logoText = (logoEl?.textContent || '').trim().replace(/\s+/g, ' ') || document.title.split(/[|—-]/)[0].trim();

    const navEl = el.querySelector('nav');
    const navLinks = navEl
      ? [...navEl.querySelectorAll('a')].map((a) => ({
          href: a.getAttribute('href') || '#',
          text: a.textContent.trim().replace(/\s+/g, ' '),
        })).filter((l) => l.text)
      : [];

    const allLinks = [...el.querySelectorAll('a, button')].filter((node) => {
      if (logoEl && (node === logoEl || logoEl.contains(node))) return false;
      if (navEl && navEl.contains(node)) return false;
      if (node.closest('.mmenu, .burger')) return false;
      const cls = String(node.className || '').toLowerCase();
      if (cls.includes('burger') || cls.includes('menu-btn')) return false;
      return node.textContent.trim().length > 0;
    });

    const actions = allLinks.slice(0, 3).map((node, i) => ({
      href: node.getAttribute('href') || '#precos',
      text: node.textContent.trim().replace(/\s+/g, ' '),
      isPrimary: i === allLinks.length - 1 || /btn|primary|cta/i.test(String(node.className || '')),
    }));

    return { logoHref, logoSvg, logoText, navLinks, actions };
  }

  function ensureVariantCss() {
    let tag = document.getElementById('pc-variant-styles');
    if (!tag) {
      tag = document.createElement('style');
      tag.id = 'pc-variant-styles';
      document.head.appendChild(tag);
    }
    tag.textContent = `
      [data-pc-hdr-variant="glass-bar"] {
        background: rgba(255, 255, 255, 0.78) !important;
        backdrop-filter: blur(16px) !important;
        -webkit-backdrop-filter: blur(16px) !important;
        border-bottom: 1px solid rgba(20, 20, 22, 0.08) !important;
        box-shadow: 0 4px 20px -12px rgba(0, 0, 0, 0.14) !important;
      }
      [data-pc-hdr-variant="floating-pill"] {
        max-width: 1120px !important;
        margin: 14px auto !important;
        border-radius: 999px !important;
        background: rgba(255, 255, 255, 0.88) !important;
        backdrop-filter: blur(16px) !important;
        -webkit-backdrop-filter: blur(16px) !important;
        border: 1px solid rgba(20, 20, 22, 0.1) !important;
        box-shadow: 0 14px 36px -14px rgba(0, 0, 0, 0.18) !important;
        left: 16px !important;
        right: 16px !important;
      }
      [data-pc-hdr-variant="dark-bar"] {
        background: #141416 !important;
        color: #F4F4F5 !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
      }
      [data-pc-hdr-variant="dark-bar"] a,
      [data-pc-hdr-variant="dark-bar"] span {
        color: #F4F4F5 !important;
      }
      [data-pc-hdr-variant="compact-clean"] {
        padding-top: 6px !important;
        padding-bottom: 6px !important;
        background: rgba(250, 249, 246, 0.96) !important;
        border-bottom: 1px solid rgba(20, 20, 22, 0.1) !important;
        box-shadow: none !important;
      }
    `;
  }

  function applySectionVariant(sid, variantId) {
    const el = document.querySelector(`[data-pc-sid="${sid}"]`);
    if (!el) return;
    const kind = detectSectionKind(el);
    pushUndo();

    if (!originalSectionMap.has(sid)) {
      const clone = el.cloneNode(true);
      clone.removeAttribute('data-pc-sid');
      originalSectionMap.set(sid, clone.outerHTML);
    }

    if (variantId === 'original') {
      el.removeAttribute('data-pc-hdr-variant');
      const origHtml = originalSectionMap.get(sid);
      if (origHtml && kind !== 'header') {
        const tpl = document.createElement('template');
        tpl.innerHTML = origHtml.trim();
        const restored = tpl.content.firstElementChild;
        if (restored) {
          restored.setAttribute('data-pc-sid', sid);
          el.replaceWith(restored);
          selectedEl = restored;
        }
      }
      sectionVariantMap.set(sid, 'original');
      notifyDirty();
      updateBoxes();
      return;
    }

    if (kind === 'header') {
      ensureVariantCss();
      el.setAttribute('data-pc-hdr-variant', variantId);
      sectionVariantMap.set(sid, variantId);
      notifyDirty();
      setTimeout(updateBoxes, 60);
      return;
    }

    if (kind === 'hero') {
      if (variantId === 'centered') {
        el.style.textAlign = 'center';
        el.style.borderRadius = '';
        el.style.border = '';
        el.style.margin = '';
      } else if (variantId === 'left-aligned') {
        el.style.textAlign = 'left';
        el.style.borderRadius = '';
        el.style.border = '';
        el.style.margin = '';
      } else if (variantId === 'framed-card') {
        el.style.maxWidth = '1180px';
        el.style.margin = '96px auto 32px';
        el.style.borderRadius = '24px';
        el.style.border = '1px solid rgba(0,0,0,0.1)';
        el.style.backgroundColor = 'rgba(255,255,255,0.65)';
      }
      sectionVariantMap.set(sid, variantId);
      notifyDirty();
      updateBoxes();
      return;
    }

    if (kind === 'cards' || kind === 'pricing') {
      const grid = [...el.querySelectorAll('*')].find((c) => {
        const cs = getComputedStyle(c);
        return cs.display === 'grid' && c.children.length >= 2;
      });
      if (grid) {
        if (variantId === 'cols-2') grid.style.gridTemplateColumns = 'repeat(2, minmax(0, 1fr))';
        else if (variantId === 'cols-3') grid.style.gridTemplateColumns = 'repeat(3, minmax(0, 1fr))';
        else if (variantId === 'list') grid.style.gridTemplateColumns = '1fr';
      }
      sectionVariantMap.set(sid, variantId);
      notifyDirty();
      updateBoxes();
      return;
    }

    if (kind === 'footer') {
      const pal = readPagePalette();
      if (variantId === 'dark-band') {
        el.style.backgroundColor = pal.ink;
        el.style.color = pal.bg;
      } else if (variantId === 'minimal-row') {
        el.style.paddingTop = '28px';
        el.style.paddingBottom = '28px';
      }
      sectionVariantMap.set(sid, variantId);
      notifyDirty();
      updateBoxes();
    }
  }

  let lidCounter = 1;
  function getOrAssignLid(el) {
    let lid = el.getAttribute('data-pc-lid');
    if (!lid) {
      lid = 'ly-' + (lidCounter++) + '-' + Math.random().toString(36).slice(2, 5);
      el.setAttribute('data-pc-lid', lid);
    }
    return lid;
  }

  function isMeaningfulLayer(el) {
    if (!el || isInternal(el)) return false;
    const tag = el.tagName.toLowerCase();
    if (['script', 'style', 'link', 'br', 'hr', 'meta', 'noscript'].includes(tag)) return false;
    if (['h1', 'h2', 'h3', 'h4', 'p', 'a', 'button', 'img', 'svg', 'ul', 'ol', 'form', 'input', 'nav'].includes(tag)) return true;
    if (detectIs3d(el)) return true;
    const cs = getComputedStyle(el);
    const hasVisualBox =
      (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent') ||
      (cs.borderWidth && parseFloat(cs.borderWidth) > 0 && cs.borderStyle !== 'none') ||
      cs.display === 'grid';
    const r = el.getBoundingClientRect();
    return hasVisualBox && r.width >= 40 && r.height >= 24;
  }

  function scanLayerTree(rootEl, depth = 0) {
    if (!rootEl || depth > 2) return [];
    const result = [];
    for (const child of [...rootEl.children]) {
      if (isInternal(child)) continue;
      if (isMeaningfulLayer(child)) {
        const lid = getOrAssignLid(child);
        const text = (child.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 28);
        const kind = getFriendlyElementName(child);
        const label = text && !['Seção', 'Bloco', 'Card / Bloco'].includes(kind) ? text : kind + (text ? ' · ' + text.slice(0, 18) : '');
        result.push({
          lid,
          tag: child.tagName.toLowerCase(),
          label,
          kind,
          hidden: child.getAttribute('data-pc-hidden') === 'true',
          locked: child.getAttribute('data-pc-locked') === 'true',
          children: depth < 2 ? scanLayerTree(child, depth + 1) : [],
        });
      } else {
        // Flatten transparent layout wrappers so layer tree stays clean like Figma
        const nested = scanLayerTree(child, depth);
        for (const n of nested) result.push(n);
      }
      if (result.length >= 24) break;
    }
    return result;
  }

  function scanSections() {
    const candidates = [];
    const bodyChildren = [...document.body.children].filter(
      (el) => !isInternal(el) && !['SCRIPT', 'STYLE', 'LINK', 'NOSCRIPT'].includes(el.tagName)
    );

    for (const child of bodyChildren) {
      const tag = child.tagName.toLowerCase();
      if (tag === 'main') {
        const mainChildren = [...child.children].filter(
          (c) => !isInternal(c) && !['SCRIPT', 'STYLE'].includes(c.tagName)
        );
        for (const mc of mainChildren) candidates.push(mc);
      } else if (['header', 'section', 'footer', 'article'].includes(tag)) {
        candidates.push(child);
      } else if (tag === 'div' && child.getBoundingClientRect().height >= 80) {
        candidates.push(child);
      }
    }

    sectionNodes = candidates;
    return sectionNodes.map((el, idx) => {
      const sid = el.getAttribute('data-pc-sid') || 'sec-' + idx + '-' + Math.random().toString(36).slice(2, 6);
      el.setAttribute('data-pc-sid', sid);
      const kind = detectSectionKind(el);
      return {
        sid,
        tag: el.tagName.toLowerCase(),
        id: el.id || '',
        label: getSectionLabel(el, idx),
        kind,
        kindLabel: KIND_LABELS[kind] || 'Seção',
        variants: getVariantsForKind(kind),
        activeVariant: sectionVariantMap.get(sid) || 'original',
        hidden: el.getAttribute('data-pc-hidden') === 'true',
        locked: el.getAttribute('data-pc-locked') === 'true',
        parentTag: el.parentElement ? el.parentElement.tagName.toLowerCase() : 'body',
        layers: scanLayerTree(el, 0),
      };
    });
  }

  function scanCssTokens() {
    const tokens = [];
    const seen = new Set();
    const styles = [...document.querySelectorAll('style:not([data-pc-internal])')];
    for (const s of styles) {
      const text = s.textContent || '';
      const rootMatches = [...text.matchAll(/:root\s*\{([\s\S]*?)\}/g)];
      for (const m of rootMatches) {
        const body = m[1];
        const varMatches = [...body.matchAll(/(--[a-zA-Z0-9_-]+)\s*:\s*([^;]+);/g)];
        for (const vm of varMatches) {
          const name = vm[1].trim();
          const value = vm[2].trim();
          if (seen.has(name)) continue;
          seen.add(name);
          const isColor = /^#[0-9a-fA-F]{3,8}$|^rgba?\(|^hsla?\(/.test(value);
          const isFont = /sans|serif|mono|font/i.test(name) || /serif|sans-serif|monospace/i.test(value);
          if (isColor || isFont) {
            tokens.push({ name, value, kind: isColor ? 'color' : 'font' });
          }
        }
      }
    }
    const bodyStyle = getComputedStyle(document.body);
    return {
      tokens,
      bodyBg: rgbToHex(bodyStyle.backgroundColor) || '#ffffff',
      bodyColor: rgbToHex(bodyStyle.color) || '#111111',
      bodyFont: bodyStyle.fontFamily,
    };
  }

  // Smart layout repair when removing or duplicating cards/items inside a grid/flex container
  function repairParentLayout(parent) {
    if (!parent || parent === document.body || parent === document.documentElement) return;
    const visibleChildren = [...parent.children].filter(
      (c) => !isInternal(c) && !['SCRIPT', 'STYLE'].includes(c.tagName) && getComputedStyle(c).display !== 'none'
    );
    const count = visibleChildren.length;
    if (count === 0) return;

    const cs = getComputedStyle(parent);
    if (cs.display === 'grid') {
      const cols = cs.gridTemplateColumns.split(/\s+/).filter(Boolean).length;
      if (cols >= 2 && cols !== count) {
        const targetCols = Math.max(1, Math.min(count, 4));
        parent.style.gridTemplateColumns = `repeat(${targetCols}, minmax(0, 1fr))`;
      }
    }
  }

  function safeRemoveElement(el) {
    if (!el || el === document.body || el === document.documentElement) return;
    pushUndo();
    const parent = el.parentElement;
    if (selectedEl && (selectedEl === el || el.contains(selectedEl))) {
      selectedEl = null;
    }
    el.remove();
    repairParentLayout(parent);
    notifyDirty();
    updateBoxes();
  }

  function safeDuplicateElement(el) {
    if (!el || !el.parentElement || el === document.body) return;
    pushUndo();
    const parent = el.parentElement;
    const clone = el.cloneNode(true);
    clone.removeAttribute('data-pc-sid');
    if (clone.id) clone.id = clone.id + '-2';
    parent.insertBefore(clone, el.nextSibling);
    repairParentLayout(parent);
    selectedEl = clone;
    notifyDirty();
    updateBoxes();
    post('ELEMENT_SELECTED', describeSelected(selectedEl));
  }

  function moveSectionByDelta(el, delta) {
    const sec = el?.closest('[data-pc-sid]');
    if (!sec || !sec.parentElement) return;
    const parent = sec.parentElement;
    const siblings = [...parent.children].filter((c) => c.hasAttribute('data-pc-sid'));
    const idx = siblings.indexOf(sec);
    const targetIdx = idx + delta;
    if (idx === -1 || targetIdx < 0 || targetIdx >= siblings.length) return;
    pushUndo();
    if (delta < 0) {
      parent.insertBefore(sec, siblings[targetIdx]);
    } else {
      parent.insertBefore(sec, siblings[targetIdx].nextSibling);
    }
    sec.scrollIntoView({ behavior: 'smooth', block: 'center' });
    notifyDirty();
    setTimeout(updateBoxes, 220);
  }

  function buildFloatingToolbar() {
    floatBar.innerHTML = '';
    if (!selectedEl || mode !== 'edit' || isInlineEditing || !document.body.contains(selectedEl)) {
      floatBar.style.display = 'none';
      return;
    }

    const isSection = selectedEl.hasAttribute('data-pc-sid');
    const mkBtn = (label, onClick, danger = false) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pc-float-btn' + (danger ? ' is-danger' : '');
      b.textContent = label;
      b.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      });
      return b;
    };
    const mkSep = () => {
      const s = document.createElement('span');
      s.className = 'pc-float-sep';
      return s;
    };

    if (isSection) {
      floatBar.appendChild(mkBtn('↑', () => moveSectionByDelta(selectedEl, -1)));
      floatBar.appendChild(mkBtn('↓', () => moveSectionByDelta(selectedEl, 1)));
      floatBar.appendChild(mkSep());
    } else if (!focusState) {
      floatBar.appendChild(mkBtn('Focar', () => enterFocusMode(selectedEl)));
      floatBar.appendChild(mkSep());
    }

    floatBar.appendChild(mkBtn('Duplicar', () => safeDuplicateElement(selectedEl)));
    floatBar.appendChild(mkSep());
    floatBar.appendChild(mkBtn('Remover', () => safeRemoveElement(selectedEl), true));

    const r = selectedEl.getBoundingClientRect();
    floatBar.style.display = 'flex';
    const barWidth = floatBar.offsetWidth || 320;
    let top = r.top - 52;
    if (top < 12) top = Math.min(window.innerHeight - 54, r.bottom + 14);
    let left = r.left + r.width / 2 - barWidth / 2;
    left = Math.max(12, Math.min(window.innerWidth - barWidth - 12, left));
    floatBar.style.top = top + 'px';
    floatBar.style.left = left + 'px';
  }

  function updateBoxes() {
    ensureOverlaysMounted();
    // Never flash a noisy hover box while moving the mouse — show selection ONLY on click
    hoverBox.style.display = 'none';

    if (mode !== 'edit' || !selectedEl || !document.body.contains(selectedEl)) {
      selectBox.style.display = 'none';
      floatBar.style.display = 'none';
    } else {
      const r = selectedEl.getBoundingClientRect();
      selectBox.style.display = 'block';
      selectBox.style.top = r.top + 'px';
      selectBox.style.left = r.left + 'px';
      selectBox.style.width = r.width + 'px';
      selectBox.style.height = r.height + 'px';
      selectBadge.textContent =
        uiLevel === 'simple'
          ? getFriendlyElementName(selectedEl)
          : selectedEl.tagName.toLowerCase() + (selectedEl.id ? '#' + selectedEl.id : '');
      buildFloatingToolbar();
    }

    renderPins();
  }

  function renderPins() {
    ensureOverlaysMounted();
    pinLayer.innerHTML = '';
    if (mode === 'preview') return;
    pins.forEach((pin, index) => {
      let target = null;
      try {
        target = document.querySelector(pin.selector);
      } catch {}
      if (!target) return;
      const r = target.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return;
      const x = r.left + r.width * (typeof pin.rx === 'number' ? pin.rx : 0.5);
      const y = r.top + r.height * (typeof pin.ry === 'number' ? pin.ry : 0.25);
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'pc-pin' + (pin.resolved ? ' is-resolved' : '');
      el.setAttribute('data-pc-internal', 'true');
      el.textContent = String(index + 1);
      el.title = pin.note || 'Anotação #' + (index + 1);
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        post('PIN_CLICKED', { id: pin.id });
      });
      pinLayer.appendChild(el);
    });
  }

  function detectIs3d(el) {
    if (!el || el === document.body) return false;
    const cs = getComputedStyle(el);
    if (cs.transformStyle === 'preserve-3d' || cs.perspective !== 'none') return true;
    if (cs.transform && cs.transform.startsWith('matrix3d')) return true;
    const cls = String(el.className || '').toLowerCase();
    if (/\b(l-card|card-3d|layer|stage|scene|cube|tilt|card-wrap)\b/.test(cls)) return true;
    if (el.querySelector && el.querySelector('[style*="preserve-3d"], .card-3d, .l-card')) return true;
    return false;
  }

  function readElementTransform(el) {
    return {
      tx: parseFloat(el.getAttribute('data-pc-tx') || '0') || 0,
      ty: parseFloat(el.getAttribute('data-pc-ty') || '0') || 0,
      scale: parseFloat(el.getAttribute('data-pc-scale') || '1') || 1,
      rotateX: parseFloat(el.getAttribute('data-pc-rx') || '0') || 0,
      rotateY: parseFloat(el.getAttribute('data-pc-ry') || '0') || 0,
      rotateZ: parseFloat(el.getAttribute('data-pc-rz') || '0') || 0,
    };
  }

  function applyElementTransform(el, patch, recordUndo = true) {
    if (!el || el === document.body) return;
    if (recordUndo) pushUndo();
    const cur = readElementTransform(el);
    const next = { ...cur, ...patch };
    el.setAttribute('data-pc-tx', String(next.tx));
    el.setAttribute('data-pc-ty', String(next.ty));
    el.setAttribute('data-pc-scale', String(next.scale));
    el.setAttribute('data-pc-rx', String(next.rotateX));
    el.setAttribute('data-pc-ry', String(next.rotateY));
    el.setAttribute('data-pc-rz', String(next.rotateZ));

    const tf = `perspective(1000px) translate3d(${next.tx}px, ${next.ty}px, 0px) scale(${next.scale}) rotateX(${next.rotateX}deg) rotateY(${next.rotateY}deg) rotateZ(${next.rotateZ}deg)`;
    el.style.setProperty('transform', tf, 'important');
    el.style.setProperty('transform-style', 'preserve-3d');
    if (recordUndo) {
      notifyDirty();
      updateBoxes();
    }
  }

  function applyScrollEffect(effect) {
    pushUndo();
    const oldCss = document.getElementById('pc-scroll-fx-css');
    const oldJs = document.getElementById('pc-scroll-fx-js');
    if (oldCss) oldCss.remove();
    if (oldJs) oldJs.remove();
    document.documentElement.removeAttribute('data-pc-scroll-fx');
    document.querySelectorAll('[data-pc-fx-seen]').forEach((n) => n.removeAttribute('data-pc-fx-seen'));

    if (!effect || effect === 'original') {
      notifyDirty();
      return;
    }

    document.documentElement.setAttribute('data-pc-scroll-fx', effect);

    const css = document.createElement('style');
    css.id = 'pc-scroll-fx-css';
    if (effect === 'static') {
      css.textContent = `
        [data-pc-scroll-fx="static"] *, [data-pc-scroll-fx="static"] *::before, [data-pc-scroll-fx="static"] *::after {
          animation-duration: 0.001ms !important;
          transition-duration: 0.001ms !important;
        }
        [data-pc-scroll-fx="static"] section, [data-pc-scroll-fx="static"] footer { opacity: 1 !important; transform: none !important; }
      `;
    } else if (effect === 'fade-up') {
      css.textContent = `
        [data-pc-scroll-fx="fade-up"] section, [data-pc-scroll-fx="fade-up"] footer {
          transition: opacity 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1);
        }
        [data-pc-scroll-fx="fade-up"] .pc-fx-init { opacity: 0; transform: translateY(36px); }
        [data-pc-scroll-fx="fade-up"] .pc-fx-in { opacity: 1; transform: translateY(0); }
      `;
    } else if (effect === 'zoom-in') {
      css.textContent = `
        [data-pc-scroll-fx="zoom-in"] section, [data-pc-scroll-fx="zoom-in"] footer {
          transition: opacity 0.75s cubic-bezier(0.22,1,0.36,1), transform 0.75s cubic-bezier(0.22,1,0.36,1);
        }
        [data-pc-scroll-fx="zoom-in"] .pc-fx-init { opacity: 0; transform: scale(0.94); }
        [data-pc-scroll-fx="zoom-in"] .pc-fx-in { opacity: 1; transform: scale(1); }
      `;
    } else if (effect === 'slide-alt') {
      css.textContent = `
        [data-pc-scroll-fx="slide-alt"] section, [data-pc-scroll-fx="slide-alt"] footer {
          transition: opacity 0.75s cubic-bezier(0.22,1,0.36,1), transform 0.75s cubic-bezier(0.22,1,0.36,1);
        }
        [data-pc-scroll-fx="slide-alt"] section:nth-of-type(odd).pc-fx-init { opacity: 0; transform: translateX(-44px); }
        [data-pc-scroll-fx="slide-alt"] section:nth-of-type(even).pc-fx-init { opacity: 0; transform: translateX(44px); }
        [data-pc-scroll-fx="slide-alt"] .pc-fx-in { opacity: 1 !important; transform: translateX(0) !important; }
      `;
    } else if (effect === 'parallax') {
      css.textContent = `
        [data-pc-scroll-fx="parallax"] section { will-change: transform; transition: transform 0.12s linear; }
      `;
    }
    document.head.appendChild(css);

    if (effect === 'fade-up' || effect === 'zoom-in' || effect === 'slide-alt') {
      const targets = [...document.querySelectorAll('section, footer')];
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('pc-fx-in');
              en.target.classList.remove('pc-fx-init');
            }
          });
        },
        { threshold: 0.12 }
      );
      targets.forEach((t, idx) => {
        if (idx === 0) {
          t.classList.add('pc-fx-in');
        } else {
          t.classList.add('pc-fx-init');
          io.observe(t);
        }
      });
    } else if (effect === 'parallax') {
      const script = document.createElement('script');
      script.id = 'pc-scroll-fx-js';
      script.textContent = `
        (function(){
          window.addEventListener('scroll', function(){
            if(document.documentElement.getAttribute('data-pc-scroll-fx') !== 'parallax') return;
            var sy = window.scrollY;
            document.querySelectorAll('section').forEach(function(sec, i){
              if(i === 0) return;
              var r = sec.getBoundingClientRect();
              var offset = Math.max(-24, Math.min(24, (r.top - window.innerHeight * 0.4) * 0.04));
              sec.style.transform = 'translateY(' + offset.toFixed(1) + 'px)';
            });
          }, { passive: true });
        })();
      `;
      document.body.appendChild(script);
    }

    notifyDirty();
  }

  function enterFocusMode(el) {
    if (!el || el === document.body || focusState) return;
    const snapshotHtml = serializeCleanHtml();
    const origRect = el.getBoundingClientRect();
    const placeholder = document.createComment('pc-focus-placeholder');
    const parent = el.parentNode;
    if (!parent) return;

    const backdrop = document.createElement('div');
    backdrop.className = 'pc-focus-backdrop';
    backdrop.setAttribute('data-pc-internal', 'true');

    const stage = document.createElement('div');
    stage.className = 'pc-focus-stage';
    stage.setAttribute('data-pc-internal', 'true');
    stage.style.width = Math.max(360, Math.min(960, Math.round(origRect.width || 560))) + 'px';
    stage.style.transform = 'scale(1.12)';

    const origInlineWidth = el.style.width;
    const origInlinePosition = el.style.position;
    const origInlineMargin = el.style.margin;

    parent.insertBefore(placeholder, el);
    stage.appendChild(el);
    backdrop.appendChild(stage);
    document.body.appendChild(backdrop);

    el.style.width = '100%';
    el.style.position = 'relative';
    el.style.margin = '0 auto';

    focusState = {
      targetEl: el,
      placeholder,
      backdrop,
      stage,
      origInlineWidth,
      origInlinePosition,
      origInlineMargin,
      snapshotHtml,
      zoom: 1.12,
      testing: false,
    };

    selectedEl = el;
    updateBoxes();
    post('FOCUS_STATE', {
      active: true,
      label: getFriendlyElementName(el),
      zoom: 1.12,
      testing: false,
      layers: scanLayerTree(el, 0),
    });
    post('ELEMENT_SELECTED', describeSelected(el));
  }

  function exitFocusDom() {
    if (!focusState) return;
    const { targetEl, placeholder, backdrop, origInlineWidth, origInlinePosition, origInlineMargin } = focusState;
    targetEl.style.width = origInlineWidth;
    targetEl.style.position = origInlinePosition;
    targetEl.style.margin = origInlineMargin;
    if (placeholder.parentNode) {
      placeholder.parentNode.insertBefore(targetEl, placeholder);
      placeholder.remove();
    }
    backdrop.remove();
    focusState = null;
  }

  function confirmFocusMode() {
    if (!focusState) return;
    const el = focusState.targetEl;
    exitFocusDom();
    mode = 'edit';
    selectedEl = el;
    post('FOCUS_STATE', { active: false });
    notifyDirty();
    setTimeout(updateBoxes, 80);
  }

  function cancelFocusMode() {
    if (!focusState) return;
    const snap = focusState.snapshotHtml;
    exitFocusDom();
    mode = 'edit';
    post('FOCUS_STATE', { active: false });
    restoreSnapshot(snap);
  }

  function ensureFxStyles() {
    let tag = document.getElementById('pc-fx-styles');
    if (!tag) {
      tag = document.createElement('style');
      tag.id = 'pc-fx-styles';
      document.head.appendChild(tag);
    }
    tag.textContent = `
      [data-pc-fx="hover-lift"] { transition: transform .32s cubic-bezier(.22,1,.36,1), box-shadow .32s ease !important; }
      [data-pc-fx="hover-lift"]:hover { transform: translateY(-6px) !important; box-shadow: 0 20px 44px -14px rgba(0,0,0,0.22) !important; }

      [data-pc-fx="hover-glow"] { transition: box-shadow .3s ease, border-color .3s ease !important; border-radius: inherit; }
      [data-pc-fx="hover-glow"]:hover { box-shadow: 0 0 0 2px rgba(24,24,27,0.28), 0 14px 36px -10px rgba(0,0,0,0.22) !important; }

      [data-pc-fx="tilt-3d"] { transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s ease !important; transform-style: preserve-3d; }
      [data-pc-fx="tilt-3d"]:hover { transform: perspective(900px) rotateX(5deg) rotateY(-6deg) translateY(-4px) !important; box-shadow: 0 22px 46px -14px rgba(0,0,0,0.25) !important; }

      @keyframes pcFloatSlow { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
      [data-pc-fx="float-slow"] { animation: pcFloatSlow 4.2s ease-in-out infinite !important; }

      @keyframes pcFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
      [data-pc-fx="fade-up"] { animation: pcFadeUp .7s cubic-bezier(.22,1,.36,1) both !important; }

      @keyframes pcPulseSoft { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.025); } }
      [data-pc-fx="pulse-soft"] { animation: pcPulseSoft 3.2s ease-in-out infinite !important; }

      @keyframes pcBlurIn { from { opacity: 0; filter: blur(10px); transform: translateY(10px); } to { opacity: 1; filter: blur(0); transform: translateY(0); } }
      [data-pc-fx="blur-in"] { animation: pcBlurIn .75s cubic-bezier(.22,1,.36,1) both !important; }

      @keyframes pcShimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
      [data-pc-fx="shimmer-beam"] { position: relative; overflow: hidden !important; isolation: isolate; }
      [data-pc-fx="shimmer-beam"]::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.34) 50%, transparent 70%);
        background-size: 200% 100%;
        animation: pcShimmer 2.6s linear infinite;
        pointer-events: none;
        z-index: 2;
      }

      @keyframes pcBorderBeam { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
      [data-pc-fx="border-beam"] {
        position: relative;
        overflow: hidden !important;
        isolation: isolate;
        box-shadow: 0 0 0 1.5px rgba(99,102,241,0.45), 0 12px 32px -12px rgba(99,102,241,0.35) !important;
      }
      [data-pc-fx="border-beam"]::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        padding: 1.5px;
        background: linear-gradient(120deg, rgba(255,255,255,0.15), rgba(129,140,248,0.85), rgba(56,189,248,0.8), rgba(255,255,255,0.15));
        background-size: 240% 240%;
        animation: pcBorderBeam 3.5s ease infinite;
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        pointer-events: none;
        z-index: 3;
      }

      [data-pc-fx="scroll-sticky"] {
        position: sticky !important;
        top: 84px !important;
        z-index: 20;
      }

      @keyframes pcTextGrad { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
      [data-pc-fx="text-gradient"] {
        background: linear-gradient(90deg, #18181B, #4F46E5, #0EA5E9, #18181B) !important;
        background-size: 220% auto !important;
        -webkit-background-clip: text !important;
        background-clip: text !important;
        color: transparent !important;
        animation: pcTextGrad 5s ease infinite !important;
      }

      /* Infinite Seamless Marquee Loop */
      @keyframes pcMarqueeLeft { 0% { transform: translate3d(0,0,0); } 100% { transform: translate3d(-50%,0,0); } }
      @keyframes pcMarqueeRight { 0% { transform: translate3d(-50%,0,0); } 100% { transform: translate3d(0,0,0); } }
      [data-pc-marquee] {
        display: block !important;
        overflow: hidden !important;
        width: 100% !important;
        -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 7%, #000 93%, transparent 100%);
        mask-image: linear-gradient(90deg, transparent 0%, #000 7%, #000 93%, transparent 100%);
      }
      [data-pc-marquee] > .pc-marquee-track {
        display: flex !important;
        flex-wrap: nowrap !important;
        align-items: center !important;
        gap: var(--pc-marquee-gap, 32px) !important;
        width: max-content !important;
        will-change: transform;
        animation: pcMarqueeLeft var(--pc-marquee-dur, 24s) linear infinite;
      }
      [data-pc-marquee="right"] > .pc-marquee-track {
        animation-name: pcMarqueeRight;
      }
      [data-pc-marquee]:hover > .pc-marquee-track {
        animation-play-state: paused;
      }
      [data-pc-marquee] > .pc-marquee-track > * {
        flex: 0 0 auto !important;
        white-space: nowrap;
      }

      /* Vertical Marquee (Testimonials scrolling up/down) */
      @keyframes pcMarqueeUp { 0% { transform: translate3d(0,0,0); } 100% { transform: translate3d(0,-50%,0); } }
      @keyframes pcMarqueeDown { 0% { transform: translate3d(0,-50%,0); } 100% { transform: translate3d(0,0,0); } }
      [data-pc-marquee="up"],
      [data-pc-marquee="down"] {
        display: block !important;
        overflow: hidden !important;
        max-height: 460px !important;
        -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 10%, #000 90%, transparent 100%);
        mask-image: linear-gradient(180deg, transparent 0%, #000 10%, #000 90%, transparent 100%);
      }
      [data-pc-marquee="up"] > .pc-marquee-track,
      [data-pc-marquee="down"] > .pc-marquee-track {
        display: flex !important;
        flex-direction: column !important;
        flex-wrap: nowrap !important;
        gap: var(--pc-marquee-gap, 16px) !important;
        width: 100% !important;
        will-change: transform;
        animation: pcMarqueeUp var(--pc-marquee-dur, 22s) linear infinite;
      }
      [data-pc-marquee="up"] > .pc-marquee-track > *,
      [data-pc-marquee="down"] > .pc-marquee-track > * {
        white-space: normal !important;
        width: 100% !important;
      }
      [data-pc-marquee="down"] > .pc-marquee-track {
        animation-name: pcMarqueeDown;
      }

      /* Spotlight (Holofote seguindo o mouse, estritamente contido no elemento) */
      [data-pc-fx="spotlight"] {
        position: relative;
        overflow: hidden !important;
        isolation: isolate;
      }
      [data-pc-fx="spotlight"]::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        opacity: 0;
        transition: opacity .25s ease;
        background: radial-gradient(280px circle at var(--pc-mx, 50%) var(--pc-my, 50%), rgba(255,255,255,0.34), rgba(99,102,241,0.14) 40%, transparent 72%);
        z-index: 3;
      }
      [data-pc-fx="spotlight"]:hover::after {
        opacity: 1;
      }

      /* 3D Card Spin / Flip with optional text fade at 90deg & back face */
      @keyframes pcFlip3dSpin {
        0% { transform: perspective(1000px) rotateY(0deg); }
        45% { transform: perspective(1000px) rotateY(180deg); }
        55% { transform: perspective(1000px) rotateY(180deg); }
        100% { transform: perspective(1000px) rotateY(360deg); }
      }
      @keyframes pcFlipHideInner {
        0%, 18% { opacity: 1; }
        26%, 74% { opacity: 0; }
        82%, 100% { opacity: 1; }
      }
      [data-pc-fx="flip-3d-loop"] {
        transform-style: preserve-3d;
        animation: pcFlip3dSpin 7s ease-in-out infinite !important;
      }
      [data-pc-fx="flip-3d-loop"][data-pc-flip-hide-text="true"] > * {
        animation: pcFlipHideInner 7s ease-in-out infinite !important;
      }
      [data-pc-fx="flip-3d-hover"] {
        transform-style: preserve-3d;
        transition: transform .65s cubic-bezier(.22,1,.36,1) !important;
      }
      [data-pc-fx="flip-3d-hover"]:hover {
        transform: perspective(1000px) rotateY(180deg) !important;
      }
      [data-pc-fx="flip-3d-hover"][data-pc-flip-hide-text="true"] > * {
        transition: opacity .22s ease;
      }
      [data-pc-fx="flip-3d-hover"][data-pc-flip-hide-text="true"]:hover > * {
        opacity: 0;
      }
      [data-pc-flip-back]::before {
        content: attr(data-pc-flip-back);
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: #141416;
        color: #FAFAFA;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        text-align: center;
        font-weight: 600;
        font-size: 15px;
        transform: rotateY(180deg);
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        pointer-events: none;
        z-index: 4;
      }

      /* Zoom In / Zoom Out */
      [data-pc-fx="zoom-hover"] { transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s ease !important; }
      [data-pc-fx="zoom-hover"]:hover { transform: scale(1.06) !important; z-index: 10; }
      @keyframes pcZoomPulse { 0%, 100% { transform: scale(0.96); } 50% { transform: scale(1.05); } }
      [data-pc-fx="zoom-pulse"] { animation: pcZoomPulse 4s ease-in-out infinite !important; }
      [data-pc-fx="scroll-zoom"] { transition: transform .12s linear; will-change: transform; }

      /* Scroll Pixel Dissolve Overlay */
      [data-pc-fx="scroll-pixel-fade"] { position: relative; overflow: hidden !important; }
      [data-pc-fx="scroll-pixel-fade"]::after {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 4;
        background-image:
          linear-gradient(90deg, rgba(20,20,22,0.72) 50%, transparent 50%),
          linear-gradient(rgba(20,20,22,0.72) 50%, transparent 50%);
        background-size: 16px 16px;
        opacity: var(--pc-pixel-alpha, 0.85);
        transition: opacity .15s linear;
      }

      /* Word Rotator [NICHO] */
      .pc-word-rotator {
        display: inline-block;
        position: relative;
        padding: 0 6px;
        border-radius: 6px;
        background: rgba(99, 102, 241, 0.12);
        transition: opacity .28s ease, transform .28s ease, filter .28s ease;
      }
      .pc-word-rotator.is-out { opacity: 0; transform: translateY(-8px); filter: blur(4px); }
      .pc-word-rotator[data-pc-rot-anim="flip"].is-out { transform: perspective(400px) rotateX(85deg); filter: none; }

      /* Architectural Section & Footer Shapes */
      [data-pc-shape="wave-top"] {
        border-top-left-radius: 56px 28px !important;
        border-top-right-radius: 56px 28px !important;
        overflow: hidden;
      }
      [data-pc-shape="diagonal"] {
        clip-path: polygon(0 36px, 100% 0, 100% 100%, 0 100%) !important;
        padding-top: 72px !important;
      }
      [data-pc-shape="floating-card"] {
        max-width: min(1240px, calc(100% - 32px)) !important;
        margin: 28px auto !important;
        border-radius: 28px !important;
        box-shadow: 0 24px 60px -20px rgba(0,0,0,0.22) !important;
        overflow: hidden;
      }
      [data-pc-shape="mega-editorial"] {
        background: #141416 !important;
        color: #FAF9F6 !important;
        border-top-left-radius: 36px !important;
        border-top-right-radius: 36px !important;
        padding-top: 72px !important;
      }

      /* Animated Ambient Background Overlays (Aurora / Clouds / Particles) */
      @keyframes pcAuroraShift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      @keyframes pcCloudDrift {
        0% { background-position: 0px 0px, 120px 60px; }
        100% { background-position: 900px 0px, -700px 60px; }
      }
      .pc-ambient-bg {
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 0;
      }
      .pc-ambient-bg[data-pc-ambient="aurora"] {
        background: linear-gradient(125deg, rgba(99,102,241,0.16), rgba(14,165,233,0.14), rgba(236,72,153,0.12), rgba(16,185,129,0.14));
        background-size: 300% 300%;
        animation: pcAuroraShift 14s ease infinite;
      }
      .pc-ambient-bg[data-pc-ambient="clouds"] {
        background-image:
          radial-gradient(closest-side, rgba(255,255,255,0.65), transparent 100%),
          radial-gradient(closest-side, rgba(148,163,184,0.22), transparent 100%);
        background-size: 560px 260px, 720px 320px;
        animation: pcCloudDrift 34s linear infinite;
      }
      .pc-ambient-bg[data-pc-ambient="particles"] {
        background-image:
          radial-gradient(rgba(99,102,241,0.35) 1.5px, transparent 1.5px),
          radial-gradient(rgba(15,23,42,0.22) 1px, transparent 1px);
        background-size: 48px 48px, 32px 32px;
        animation: pcCloudDrift 48s linear infinite;
      }

      /* Scoped readable text contrast when applying dark/light card presets — NEVER break icon badges */
      [data-pc-preset-theme="dark"] > h1,
      [data-pc-preset-theme="dark"] > h2,
      [data-pc-preset-theme="dark"] > h3,
      [data-pc-preset-theme="dark"] > h4,
      [data-pc-preset-theme="dark"] > p,
      [data-pc-preset-theme="dark"] > li,
      [data-pc-preset-theme="dark"] h2,
      [data-pc-preset-theme="dark"] h3,
      [data-pc-preset-theme="dark"] h4,
      [data-pc-preset-theme="dark"] p {
        color: #F4F4F5 !important;
      }
      [data-pc-preset-theme="light"] h2,
      [data-pc-preset-theme="light"] h3,
      [data-pc-preset-theme="light"] h4,
      [data-pc-preset-theme="light"] p {
        color: #18181B !important;
      }

      /* Card architectural shapes (never deform inner layout) */
      [data-pc-card-shape="chamfer"] {
        clip-path: polygon(16px 0, calc(100% - 16px) 0, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0 calc(100% - 16px), 0 16px) !important;
        border-radius: 0 !important;
      }
      [data-pc-card-shape="cut-tr"] {
        clip-path: polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%) !important;
      }
      [data-pc-card-shape="pill"] {
        border-radius: 999px !important;
      }
    `;
  }

  function initRuntimeFxListeners() {
    if (window.__pcRuntimeFxBound) return;
    window.__pcRuntimeFxBound = true;
    // Spotlight pointer tracking
    document.addEventListener('mousemove', (e) => {
      document.querySelectorAll('[data-pc-fx="spotlight"]').forEach((el) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--pc-mx', Math.round(e.clientX - r.left) + 'px');
        el.style.setProperty('--pc-my', Math.round(e.clientY - r.top) + 'px');
      });
    }, { passive: true });

    // Scroll-linked zoom & pixel dissolve
    const onScrollFx = () => {
      const vh = window.innerHeight || 800;
      document.querySelectorAll('[data-pc-fx="scroll-zoom"]').forEach((el) => {
        const r = el.getBoundingClientRect();
        const prog = Math.max(0, Math.min(1, 1 - Math.abs(r.top + r.height / 2 - vh / 2) / (vh * 0.75)));
        const sc = (0.88 + prog * 0.16).toFixed(3);
        el.style.transform = `scale(${sc})`;
      });
      document.querySelectorAll('[data-pc-fx="scroll-pixel-fade"]').forEach((el) => {
        const r = el.getBoundingClientRect();
        const visibleProg = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.65)));
        el.style.setProperty('--pc-pixel-alpha', (1 - visibleProg).toFixed(2));
      });
    };
    window.addEventListener('scroll', onScrollFx, { passive: true });
    onScrollFx();

    // Word Rotators [NICHO]
    setInterval(() => {
      document.querySelectorAll('.pc-word-rotator[data-pc-words]').forEach((span) => {
        const words = (span.getAttribute('data-pc-words') || '').split('|').filter(Boolean);
        if (words.length < 2) return;
        const idx = (Number(span.getAttribute('data-pc-widx') || '0') + 1) % words.length;
        span.setAttribute('data-pc-widx', String(idx));
        span.classList.add('is-out');
        setTimeout(() => {
          span.textContent = words[idx];
          span.classList.remove('is-out');
        }, 260);
      });
    }, 2400);
  }
  initRuntimeFxListeners();

  function ensureStandaloneRuntimeTag() {
    if (document.getElementById('pc-runtime-fx')) return;
    const sc = document.createElement('script');
    sc.id = 'pc-runtime-fx';
    sc.textContent = `(function(){if(window.__pcRuntimeFxBound)return;window.__pcRuntimeFxBound=true;document.addEventListener('mousemove',function(e){document.querySelectorAll('[data-pc-fx="spotlight"]').forEach(function(el){var r=el.getBoundingClientRect();el.style.setProperty('--pc-mx',Math.round(e.clientX-r.left)+'px');el.style.setProperty('--pc-my',Math.round(e.clientY-r.top)+'px');});},{passive:true});function s(){var vh=window.innerHeight||800;document.querySelectorAll('[data-pc-fx="scroll-zoom"]').forEach(function(el){var r=el.getBoundingClientRect();var p=Math.max(0,Math.min(1,1-Math.abs(r.top+r.height/2-vh/2)/(vh*0.75)));el.style.transform='scale('+(0.88+p*0.16).toFixed(3)+')';});document.querySelectorAll('[data-pc-fx="scroll-pixel-fade"]').forEach(function(el){var r=el.getBoundingClientRect();var p=Math.max(0,Math.min(1,(vh-r.top)/(vh*0.65)));el.style.setProperty('--pc-pixel-alpha',(1-p).toFixed(2));});}window.addEventListener('scroll',s,{passive:true});s();setInterval(function(){document.querySelectorAll('.pc-word-rotator[data-pc-words]').forEach(function(sp){var w=(sp.getAttribute('data-pc-words')||'').split('|').filter(Boolean);if(w.length<2)return;var i=(Number(sp.getAttribute('data-pc-widx')||'0')+1)%w.length;sp.setAttribute('data-pc-widx',String(i));sp.classList.add('is-out');setTimeout(function(){sp.textContent=w[i];sp.classList.remove('is-out');},260);});},2400);})();`;
    document.body.appendChild(sc);
  }

  function resolveEffectTarget(el) {
    if (!el) return el;
    // If the user selected a 3D wrapper (e.g. #stageBox / #obj / #faceA / #lCard) that wraps an inner visual surface (.card-body),
    // apply surface effects strictly onto the inner surface so they never leak outside the 3D shape!
    if (detectIs3d(el) || el.id === 'stageBox' || el.id === 'scene' || el.id === 'obj') {
      const innerSurface = el.querySelector('.card-body, .phone-body');
      if (innerSurface) return innerSurface;
      const firstChild = el.firstElementChild;
      if (firstChild && el.children.length === 1) {
        const fcs = getComputedStyle(firstChild);
        if (parseFloat(fcs.borderRadius) > 0 || (fcs.backgroundColor && fcs.backgroundColor !== 'rgba(0, 0, 0, 0)')) {
          return firstChild;
        }
      }
    }
    return el;
  }

  function unwrapMarquee(el) {
    if (!el) return;
    const track = el.querySelector(':scope > .pc-marquee-track');
    if (track) {
      const originals = Array.from(track.children).filter((c) => !c.hasAttribute('data-pc-marquee-clone'));
      originals.forEach((node) => el.appendChild(node));
      track.remove();
    }
    el.removeAttribute('data-pc-marquee');
    el.style.removeProperty('--pc-marquee-dur');
    el.style.removeProperty('--pc-marquee-gap');
  }

  function applyMarquee(el, dir, speedSec) {
    if (!el || el === document.body) return;
    ensureFxStyles();
    const dur = Math.max(8, Math.min(60, Number(speedSec) || 24));
    if (el.querySelector(':scope > .pc-marquee-track')) {
      el.setAttribute('data-pc-marquee', dir);
      el.style.setProperty('--pc-marquee-dur', dur + 's');
      return;
    }
    const items = Array.from(el.children).filter((c) => !isInternal(c));
    if (items.length < 2) return;
    const cs = getComputedStyle(el);
    const gapVal = cs.gap && cs.gap !== 'normal' ? cs.gap : '32px';
    const track = document.createElement('div');
    track.className = 'pc-marquee-track';
    items.forEach((it) => track.appendChild(it));
    // Duplicate items once for seamless -50% infinite loop
    items.forEach((it) => {
      const clone = it.cloneNode(true);
      clone.setAttribute('data-pc-marquee-clone', 'true');
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
    el.appendChild(track);
    el.setAttribute('data-pc-marquee', dir);
    el.style.setProperty('--pc-marquee-dur', dur + 's');
    el.style.setProperty('--pc-marquee-gap', gapVal);
  }

  function findMarqueeTarget(el) {
    if (!el || el === document.body) return null;
    if (el.querySelector(':scope > .pc-marquee-track')) return el;
    const directItems = Array.from(el.children).filter((c) => !isInternal(c));
    if (directItems.length >= 2) return el;
    let cur = el.parentElement;
    for (let depth = 0; depth < 2 && cur && cur !== document.body && cur.tagName !== 'MAIN'; depth++) {
      if (cur.querySelector(':scope > .pc-marquee-track')) return cur;
      const kids = Array.from(cur.children).filter((c) => !isInternal(c));
      if (kids.length >= 2) return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  function applyElementEffect(el, fx, opts = {}) {
    if (!el || el === document.body) return;
    ensureFxStyles();
    pushUndo();
    const target = resolveEffectTarget(el);
    const isMarquee = ['marquee-left', 'marquee-right', 'marquee-up', 'marquee-down'].includes(fx);
    if (!isMarquee) {
      unwrapMarquee(el);
      if (el.parentElement && el.parentElement.hasAttribute('data-pc-marquee')) {
        unwrapMarquee(el.parentElement);
      }
    }

    if (!fx || fx === 'none') {
      el.removeAttribute('data-pc-fx');
      el.removeAttribute('data-pc-flip-hide-text');
      el.removeAttribute('data-pc-flip-back');
      if (target !== el) {
        target.removeAttribute('data-pc-fx');
        target.removeAttribute('data-pc-flip-hide-text');
        target.removeAttribute('data-pc-flip-back');
      }
    } else if (isMarquee) {
      const mTarget = findMarqueeTarget(el);
      if (!mTarget) {
        post('EFFECT_NOTICE', { message: 'Loop precisa de uma lista com 2 ou mais itens (selecione a faixa ou grade).' });
        return;
      }
      mTarget.setAttribute('data-pc-fx', fx);
      const dir = fx.replace('marquee-', '');
      applyMarquee(mTarget, dir, opts.speed || 22);
      if (mTarget !== el) {
        selectElement(mTarget);
      }
    } else {
      const isSurfaceFx = ['shimmer-beam', 'border-beam', 'hover-glow', 'spotlight', 'scroll-pixel-fade'].includes(fx);
      const dest = isSurfaceFx && target !== el ? target : el;
      if (dest !== el) el.removeAttribute('data-pc-fx');
      if (dest === el && target !== el) target.removeAttribute('data-pc-fx');
      dest.setAttribute('data-pc-fx', fx);
      if (['spotlight', 'scroll-zoom', 'scroll-pixel-fade'].includes(fx)) {
        ensureStandaloneRuntimeTag();
      }
    }
    notifyDirty();
    updateBoxes();
  }

  function applyFlipOptions(el, { hideText, backText }) {
    if (!el) return;
    ensureFxStyles();
    pushUndo();
    const target = resolveEffectTarget(el);
    if (hideText) target.setAttribute('data-pc-flip-hide-text', 'true');
    else target.removeAttribute('data-pc-flip-hide-text');
    if (backText && String(backText).trim()) {
      target.style.position = target.style.position || 'relative';
      target.setAttribute('data-pc-flip-back', String(backText).trim());
    } else {
      target.removeAttribute('data-pc-flip-back');
    }
    notifyDirty();
    updateBoxes();
  }

  function applyTextRotator(el, { wordsStr, targetWord, anim = 'slide', remove = false }) {
    if (!el) return;
    ensureFxStyles();
    pushUndo();
    if (remove) {
      const existing = el.querySelector('.pc-word-rotator');
      if (existing) existing.replaceWith(document.createTextNode(existing.textContent || ''));
      notifyDirty();
      updateBoxes();
      return;
    }
    const words = String(wordsStr || '')
      .split(/[,;\n|]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (words.length < 2) return;

    ensureStandaloneRuntimeTag();
    const existing = el.querySelector('.pc-word-rotator');
    if (existing) {
      existing.setAttribute('data-pc-words', words.join('|'));
      existing.setAttribute('data-pc-widx', '0');
      existing.setAttribute('data-pc-rot-anim', anim);
      existing.textContent = words[0];
    } else {
      const rawHtml = el.innerHTML || '';
      const spanHtml = `<span class="pc-word-rotator" data-pc-words="${words.join('|').replace(/"/g, '&quot;')}" data-pc-widx="0" data-pc-rot-anim="${anim}">${words[0]}</span>`;
      const needle = String(targetWord || '').trim();
      if (needle && rawHtml.includes(needle)) {
        el.innerHTML = rawHtml.replace(needle, spanHtml);
      } else if (rawHtml.includes('[NICHO]')) {
        el.innerHTML = rawHtml.replace('[NICHO]', spanHtml);
      } else {
        el.innerHTML = `${rawHtml.trim()} ${spanHtml}`;
      }
    }
    notifyDirty();
    updateBoxes();
  }

  function setScrollPin(el, pinned) {
    if (!el || el === document.body) return;
    pushUndo();
    if (pinned) {
      el.setAttribute('data-pc-pinned', 'true');
      el.style.position = 'sticky';
      el.style.top = '0px';
      el.style.zIndex = '18';
    } else {
      el.removeAttribute('data-pc-pinned');
      el.style.position = 'relative';
      el.style.top = '';
      el.style.zIndex = '';
      // Also unlock any sticky child wrapper inside this section (e.g. a sticky stage)
      el.querySelectorAll('*').forEach((child) => {
        if (getComputedStyle(child).position === 'sticky') {
          child.style.position = 'relative';
          child.style.top = 'auto';
        }
      });
    }
    notifyDirty();
    updateBoxes();
  }

  function applySectionShape(el, shape) {
    if (!el || el === document.body) return;
    ensureFxStyles();
    pushUndo();
    if (!shape || shape === 'rect') el.removeAttribute('data-pc-shape');
    else el.setAttribute('data-pc-shape', shape);
    notifyDirty();
    updateBoxes();
  }

  function applySectionBackground(el, cfg) {
    if (!el || el === document.body || !cfg) return;
    pushUndo();
    if (cfg.mode === 'original') {
      el.style.background = '';
      el.style.backgroundImage = '';
      el.style.backgroundSize = '';
      el.style.backgroundPosition = '';
    } else if (cfg.mode === 'solid') {
      el.style.background = cfg.color1 || '#ffffff';
    } else if (cfg.mode === 'gradient') {
      el.style.background = `linear-gradient(${Number(cfg.angle ?? 135)}deg, ${cfg.color1 || '#FAF6F2'} 0%, ${cfg.color2 || '#E8E2D8'} 100%)`;
    } else if (cfg.mode === 'image' && cfg.imageUrl) {
      const ov = Number(cfg.overlay ?? 0.35);
      el.style.backgroundImage = `linear-gradient(rgba(0,0,0,${ov}), rgba(0,0,0,${ov})), url("${cfg.imageUrl}")`;
      el.style.backgroundSize = 'cover';
      el.style.backgroundPosition = 'center';
    }
    notifyDirty();
    updateBoxes();
  }

  function ensureOriginalStyleSaved(el) {
    if (!el || el.hasAttribute('data-pc-orig-style')) return;
    el.setAttribute('data-pc-orig-style', el.getAttribute('style') || '');
    el.setAttribute('data-pc-orig-fx', el.getAttribute('data-pc-fx') || '');
  }

  function camelToKebab(str) {
    return str.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
  }

  function applyUiPresetStyles(el, styles) {
    if (!el || !styles) return;
    const target = resolveEffectTarget(el);
    ensureOriginalStyleSaved(target);

    // Always restore original baseline before applying a new preset so styles never pile up or corrupt icons
    const orig = target.getAttribute('data-pc-orig-style');
    if (orig !== null) {
      if (orig === '') target.removeAttribute('style');
      else target.setAttribute('style', orig);
    }
    target.removeAttribute('data-pc-preset-theme');
    target.removeAttribute('data-pc-fx');

    const isDarkBg =
      typeof styles.background === 'string' &&
      (/#1[0-9a-f]{5}|#0[0-9a-f]{5}|#2[0-7][0-9a-f]{4}/i.test(styles.background));
    const isLightBg =
      typeof styles.background === 'string' &&
      (/#fff|#faf|#fbf|#f4f|#f5f|rgba\(255,\s*255,\s*255/i.test(styles.background));

    if (el.tagName !== 'A' && el.tagName !== 'BUTTON') {
      if (isDarkBg) target.setAttribute('data-pc-preset-theme', 'dark');
      else if (isLightBg) target.setAttribute('data-pc-preset-theme', 'light');
    }

    for (const [k, v] of Object.entries(styles)) {
      if (k === 'dataPcFx') {
        ensureFxStyles();
        if (!v || v === 'none') target.removeAttribute('data-pc-fx');
        else target.setAttribute('data-pc-fx', v);
      } else {
        target.style.setProperty(camelToKebab(k), String(v), 'important');
      }
    }
    // Keep buttons cleanly centered
    if (el.tagName === 'A' || el.tagName === 'BUTTON') {
      el.style.setProperty('text-align', 'center', 'important');
      const d = getComputedStyle(el).display;
      if (d.includes('flex')) {
        el.style.setProperty('justify-content', 'center', 'important');
        el.style.setProperty('align-items', 'center', 'important');
      }
    }
  }

  function resetUiPreset(el) {
    if (!el) return;
    const target = resolveEffectTarget(el);
    pushUndo();
    const orig = target.getAttribute('data-pc-orig-style');
    if (orig !== null) {
      if (orig === '') target.removeAttribute('style');
      else target.setAttribute('style', orig);
    } else {
      target.style.background = '';
      target.style.color = '';
      target.style.border = '';
      target.style.borderRadius = '';
      target.style.boxShadow = '';
      target.style.backdropFilter = '';
    }
    target.removeAttribute('data-pc-preset-theme');
    target.removeAttribute('data-pc-fx');
    el.removeAttribute('data-pc-fx');
    unwrapMarquee(el);
    notifyDirty();
    updateBoxes();
  }

  function applyPageBackground(cfg) {
    if (!cfg) return;
    ensureFxStyles();
    pushUndo();
    let tag = document.getElementById('pc-page-bg');
    let amb = document.getElementById('pc-ambient-bg');
    if (cfg.mode === 'original') {
      if (tag) tag.remove();
      if (amb) amb.remove();
      document.body.style.background = '';
      document.body.style.backgroundColor = '';
      document.body.style.backgroundImage = '';
      notifyDirty();
      return;
    }
    if (!tag) {
      tag = document.createElement('style');
      tag.id = 'pc-page-bg';
      document.head.appendChild(tag);
    }
    const c1 = cfg.color1 || '#FAF6F2';
    const c2 = cfg.color2 || '#EAE3DA';
    const angle = Number(cfg.angle ?? 135);
    let bgCss = c1;
    let extraCss = '';
    if (cfg.mode === 'gradient') {
      bgCss = `linear-gradient(${angle}deg, ${c1} 0%, ${c2} 100%)`;
    } else if (cfg.mode === 'image' && cfg.imageUrl) {
      const ov = Number(cfg.overlay ?? 0.35);
      bgCss = `linear-gradient(rgba(0,0,0,${ov}), rgba(0,0,0,${ov})), url("${cfg.imageUrl}")`;
      extraCss = 'background-size: cover !important; background-position: center !important;';
    }
    let patternCss = '';
    if (cfg.mode !== 'image') {
      if (cfg.pattern === 'grid') {
        patternCss = `background-image: linear-gradient(rgba(128,128,128,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(128,128,128,0.09) 1px, transparent 1px), ${cfg.mode === 'gradient' ? bgCss : `linear-gradient(${c1}, ${c1})`} !important; background-size: 32px 32px, 32px 32px, 100% 100% !important;`;
      } else if (cfg.pattern === 'dots') {
        patternCss = `background-image: radial-gradient(rgba(128,128,128,0.18) 1px, transparent 1px), ${cfg.mode === 'gradient' ? bgCss : `linear-gradient(${c1}, ${c1})`} !important; background-size: 20px 20px, 100% 100% !important;`;
      }
    }
    tag.textContent = `
      :root { --bg: ${c1} !important; }
      html, body {
        background: ${bgCss} !important;
        ${patternCss}
        ${extraCss}
        background-attachment: fixed;
      }
    `;

    // Animated ambient layer (Aurora / Nuvens / Partículas passando)
    if (cfg.ambient && cfg.ambient !== 'none') {
      if (!amb) {
        amb = document.createElement('div');
        amb.id = 'pc-ambient-bg';
        amb.className = 'pc-ambient-bg';
        amb.setAttribute('aria-hidden', 'true');
        document.body.prepend(amb);
      }
      amb.setAttribute('data-pc-ambient', cfg.ambient);
    } else if (amb) {
      amb.remove();
    }
    notifyDirty();
  }

  function previewUiPreset(styles) {
    if (!selectedEl) return;
    const target = resolveEffectTarget(selectedEl);
    if (!uiPreviewBackup || uiPreviewBackup.el !== target) {
      uiPreviewBackup = {
        el: target,
        styleAttr: target.getAttribute('style'),
        fxAttr: target.getAttribute('data-pc-fx'),
        themeAttr: target.getAttribute('data-pc-preset-theme'),
      };
    } else {
      restoreUiPreviewBackup();
      uiPreviewBackup = {
        el: target,
        styleAttr: target.getAttribute('style'),
        fxAttr: target.getAttribute('data-pc-fx'),
        themeAttr: target.getAttribute('data-pc-preset-theme'),
      };
    }
    ensureFxStyles();
    applyUiPresetStyles(selectedEl, styles);
    updateBoxes();
  }

  function restoreUiPreviewBackup() {
    if (!uiPreviewBackup) return;
    const { el, styleAttr, fxAttr, themeAttr } = uiPreviewBackup;
    if (styleAttr === null) el.removeAttribute('style');
    else el.setAttribute('style', styleAttr);
    if (fxAttr === null) el.removeAttribute('data-pc-fx');
    else el.setAttribute('data-pc-fx', fxAttr);
    if (!themeAttr) el.removeAttribute('data-pc-preset-theme');
    else el.setAttribute('data-pc-preset-theme', themeAttr);
    uiPreviewBackup = null;
    updateBoxes();
  }

  function commitUiPreset(styles) {
    if (!selectedEl) return;
    restoreUiPreviewBackup();
    const target = resolveEffectTarget(selectedEl);
    ensureOriginalStyleSaved(target);
    pushUndo();
    ensureFxStyles();
    applyUiPresetStyles(selectedEl, styles);
    notifyDirty();
    updateBoxes();
  }

  function resolveSmartTarget(rawTarget) {
    if (!rawTarget || isInternal(rawTarget)) return null;
    if (rawTarget.getAttribute('data-pc-locked') === 'true') return null;
    if (uiLevel === 'advanced') return rawTarget;

    // 1. Clicking an icon / SVG / inline pill icon (e.g. .ico-pill inside H1) selects the icon directly!
    const svgEl = rawTarget.closest('svg');
    if (svgEl && !isInternal(svgEl)) {
      // If SVG is inside a button/link, select the button; otherwise select the SVG or its icon pill wrapper
      const btnWrap = svgEl.closest('a, button');
      if (btnWrap && !isInternal(btnWrap)) return btnWrap;
      return svgEl;
    }
    const icoPill = rawTarget.closest('.ico-pill');
    if (icoPill && !isInternal(icoPill)) {
      const innerSvg = icoPill.querySelector('svg');
      return innerSvg || icoPill;
    }

    // 2. Clicking inside a button or link selects the whole button/link
    const btnParent = rawTarget.closest('a, button');
    if (btnParent && !isInternal(btnParent)) return btnParent;

    // 3. Clicking inside a 3D card/phone artifact selects that exact 3D surface
    const artifact3d = rawTarget.closest('.card-body, .phone-body, #lCard, #lPhone');
    if (artifact3d && !isInternal(artifact3d)) return artifact3d;

    // 4. Clicking directly on a heading text (not an inner icon) selects the heading
    const mainHeading = rawTarget.closest('h1, h2');
    if (mainHeading && !isInternal(mainHeading)) return mainHeading;

    // 5. Clicking inside a grid/flex card selects the card on first click, and inner elements on second click
    let cur = rawTarget;
    while (cur && cur !== document.body && !cur.hasAttribute('data-pc-sid')) {
      const parent = cur.parentElement;
      if (parent && parent !== document.body) {
        const pcs = getComputedStyle(parent);
        if ((pcs.display === 'grid' || pcs.display === 'flex') && parent.children.length >= 2 && cur.getBoundingClientRect().height >= 90) {
          if (selectedEl === cur || (selectedEl && cur.contains(selectedEl)) || (focusState && focusState.targetEl === cur)) {
            return rawTarget;
          }
          return cur;
        }
      }
      cur = parent;
    }
    return rawTarget;
  }

  function findSimilarElements(el) {
    if (!el || el === document.body || el.hasAttribute('data-pc-sid')) return [];
    const cls = [...el.classList].filter((c) => !c.startsWith('pc-') && c !== 'active');
    if (cls.length > 0) {
      try {
        const sel = el.tagName.toLowerCase() + '.' + cls.slice(0, 2).map((c) => CSS.escape(c)).join('.');
        return [...document.querySelectorAll(sel)].filter((n) => n !== el && !isInternal(n));
      } catch {}
    }
    if (el.parentElement) {
      return [...el.parentElement.children].filter((n) => n !== el && n.tagName === el.tagName && !isInternal(n));
    }
    return [];
  }

  function hexToRgb(hex) {
    if (!hex) return null;
    let h = hex.replace('#', '').trim();
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    if (h.length !== 6) return null;
    const n = parseInt(h, 16);
    if (Number.isNaN(n)) return null;
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function rgbToHsl({ r, g, b }) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / d + 2) / 6;
      else h = ((r - g) / d + 4) / 6;
    }
    return { h: h * 360, s, l };
  }

  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = Math.max(0, Math.min(1, s));
    l = Math.max(0, Math.min(1, l));
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60) [r, g, b] = [c, x, 0];
    else if (h < 120) [r, g, b] = [x, c, 0];
    else if (h < 180) [r, g, b] = [0, c, x];
    else if (h < 240) [r, g, b] = [0, x, c];
    else if (h < 300) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    const toHex = (v) => Math.round((v + m) * 255).toString(16).padStart(2, '0');
    return '#' + toHex(r) + toHex(g) + toHex(b);
  }

  // Re-hue any saturated accent color while preserving its original lightness so contrasts never break
  function rehueCssText(css, targetAccentHex) {
    const targetRgb = hexToRgb(targetAccentHex);
    if (!targetRgb) return css;
    const targetHsl = rgbToHsl(targetRgb);

    const mapColor = (rgb, alpha) => {
      const hsl = rgbToHsl(rgb);
      // Only shift colors that carry real hue saturation (skip pure white, black, neutral grays, green ok badges)
      if (hsl.s < 0.14 || hsl.l > 0.96 || hsl.l < 0.06) return null;
      const newS = Math.min(0.65, Math.max(0.15, hsl.s * (targetHsl.s / Math.max(0.2, hsl.s) * 0.65 + 0.35)));
      const hex = hslToHex(targetHsl.h, newS, hsl.l);
      if (alpha !== undefined) {
        const nr = hexToRgb(hex);
        return `rgba(${nr.r}, ${nr.g}, ${nr.b}, ${alpha})`;
      }
      return hex;
    };

    let out = css.replace(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g, (match) => {
      const rgb = hexToRgb(match);
      if (!rgb) return match;
      return mapColor(rgb) || match;
    });

    out = out.replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([0-9.]+))?\s*\)/g, (match, r, g, b, a) => {
      const mapped = mapColor({ r: +r, g: +g, b: +b }, a !== undefined ? a : undefined);
      return mapped || match;
    });

    return out;
  }

  function applyFullPalette({ bg, ink, accent, font }) {
    pushUndo();
    const accentRgb = hexToRgb(accent);
    const accentHsl = accentRgb ? rgbToHsl(accentRgb) : { h: 160, s: 0.45, l: 0.25 };

    // 1. Update all :root variables smartly
    const scanned = scanCssTokens();
    for (const t of scanned.tokens) {
      if (t.kind === 'font' && font) {
        if (/sans|body|main/i.test(t.name)) {
          document.documentElement.style.setProperty(t.name, font);
        }
      } else if (t.kind === 'color') {
        const nameLow = t.name.toLowerCase();
        if (/^--(bg|stone|ivory|paper|surface)$/.test(nameLow)) {
          document.documentElement.style.setProperty(t.name, bg);
        } else if (/^--(ink|text)$/.test(nameLow)) {
          document.documentElement.style.setProperty(t.name, ink);
        } else {
          const rgb = hexToRgb(t.value);
          if (rgb) {
            const hsl = rgbToHsl(rgb);
            if (hsl.s >= 0.12 && hsl.l > 0.08 && hsl.l < 0.94) {
              document.documentElement.style.setProperty(t.name, hslToHex(accentHsl.h, Math.min(0.6, Math.max(0.16, accentHsl.s)), hsl.l));
            }
          }
        }
      }
    }

    // 2. Re-hue hardcoded CSS colors inside <style> blocks (so cards, simulators, SVGs & borders also adapt!)
    const styles = [...document.querySelectorAll('style:not([data-pc-internal]):not(#pc-variant-styles)')];
    for (const s of styles) {
      if (!s.hasAttribute('data-pc-orig-css')) {
        s.setAttribute('data-pc-orig-css', s.textContent || '');
      }
      const baseCss = s.getAttribute('data-pc-orig-css') || '';
      s.textContent = rehueCssText(baseCss, accent);
    }

    // 3. Re-hue inline style="...#hex..." & SVG fills/strokes
    document.querySelectorAll('[style]').forEach((node) => {
      if (isInternal(node)) return;
      const st = node.getAttribute('style') || '';
      if (/#[0-9a-fA-F]{3,6}|rgba?\(/.test(st)) {
        if (!node.hasAttribute('data-pc-orig-style')) node.setAttribute('data-pc-orig-style', st);
        node.setAttribute('style', rehueCssText(node.getAttribute('data-pc-orig-style'), accent));
      }
    });

    if (bg) document.body.style.backgroundColor = bg;
    if (ink) document.body.style.color = ink;
    if (font) {
      document.body.style.fontFamily = font;
      loadGoogleFontIfNeeded(font);
    }

    // Update any active header variant CSS vars too
    document.querySelectorAll('.pc-hdr-wrap').forEach((hdr) => {
      hdr.style.setProperty('--pc-hdr-bg', bg);
      hdr.style.setProperty('--pc-hdr-ink', ink);
      hdr.style.setProperty('--pc-hdr-accent', accent);
      hdr.style.setProperty('--pc-hdr-dark-bg', ink);
      if (font) hdr.style.fontFamily = font;
    });

    notifyDirty();
    post('TOKENS_SCANNED', scanCssTokens());
  }

  function describeSelected(el) {
    if (!el || !document.body.contains(el)) return null;
    const cs = getComputedStyle(el);
    const parentSec = el.closest('[data-pc-sid]');
    const secSid = parentSec ? parentSec.getAttribute('data-pc-sid') : null;
    const secKind = parentSec ? detectSectionKind(parentSec) : 'generic';
    const isTextLeaf =
      el.children.length === 0 ||
      ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'A', 'BUTTON', 'SPAN', 'LI'].includes(el.tagName);

    const isImgTag = el.tagName === 'IMG';
    const hasBgImg = cs.backgroundImage && cs.backgroundImage !== 'none' && cs.backgroundImage.includes('url(');
    const isImage = isImgTag || hasBgImg;
    const imageSrc = isImgTag
      ? el.getAttribute('src') || ''
      : hasBgImg
        ? (cs.backgroundImage.match(/url\(["']?([^"')]+)["']?\)/)?.[1] || '')
        : '';

    const linkEl = el.tagName === 'A' ? el : el.closest('a');
    const isLink = !!linkEl || el.tagName === 'BUTTON';
    const svgEl = el.tagName.toLowerCase() === 'svg' ? el : el.closest('svg') || el.querySelector(':scope > svg');
    const isSvg = !!svgEl;
    const is3d = detectIs3d(el);
    const isSection = el.hasAttribute('data-pc-sid');
    const isTextTag = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'SPAN', 'LI', 'BLOCKQUOTE', 'LABEL'].includes(el.tagName);

    let elementCategory = 'card';
    if (is3d) elementCategory = '3d';
    else if (isSection) elementCategory = 'section';
    else if (isLink && el.children.length <= 2) elementCategory = 'button';
    else if (isImage) elementCategory = 'image';
    else if (isSvg && el.tagName.toLowerCase() === 'svg') elementCategory = 'icon';
    else if (isTextTag) elementCategory = 'text';
    else elementCategory = 'card';

    const rect = el.getBoundingClientRect();
    const fxTarget = resolveEffectTarget(el);
    const fxCs = getComputedStyle(fxTarget);
    const stageObj = document.getElementById('obj');
    const stageBtns = document.querySelectorAll('#switcher button[data-go]');
    const isNearStage =
      !!stageObj &&
      stageBtns.length > 0 &&
      (el === stageObj || stageObj.contains(el) || !!el.closest('#stageBox, #scene, .stage-col'));

    const detectedFeatures = [];
    if (is3d || isNearStage) detectedFeatures.push('3D Interativo');
    if (fxCs.backdropFilter && fxCs.backdropFilter !== 'none') detectedFeatures.push('Vidro / Blur');
    if (cs.position === 'sticky') detectedFeatures.push('Fixo ao rolar');
    if (el.hasAttribute('data-pc-marquee')) detectedFeatures.push('Loop horizontal');
    if (fxCs.boxShadow && fxCs.boxShadow !== 'none') detectedFeatures.push('Sombra');
    if (parseFloat(fxCs.borderRadius) > 0) detectedFeatures.push(`Raio ${Math.round(parseFloat(fxCs.borderRadius))}px`);
    if (fxCs.animationName && fxCs.animationName !== 'none') detectedFeatures.push('Animação ativa');

    const activeFx = el.getAttribute('data-pc-fx') || (fxTarget !== el ? fxTarget.getAttribute('data-pc-fx') : null) || 'none';
    const marqueeDurRaw = el.style.getPropertyValue('--pc-marquee-dur') || '24s';

    return {
      tag: el.tagName.toLowerCase(),
      elementCategory,
      friendlyName: getFriendlyElementName(el),
      selector: getCssSelector(el),
      sectionSid: secSid,
      sectionKind: secKind,
      sectionKindLabel: KIND_LABELS[secKind] || 'Seção',
      sectionVariants: parentSec ? getVariantsForKind(secKind) : [],
      activeVariant: secSid ? sectionVariantMap.get(secSid) || 'original' : 'original',
      text: isTextLeaf ? el.textContent.trim() : '',
      editableText: isTextLeaf,
      fontFamily: cs.fontFamily,
      fontSize: parseFloat(cs.fontSize) || 16,
      fontWeight: cs.fontWeight,
      textAlign: cs.textAlign,
      lineHeight: parseFloat(cs.lineHeight) || Math.round((parseFloat(cs.fontSize) || 16) * 1.4),
      width: Math.round(rect.width),
      height: Math.round(rect.height),
      detached: el.getAttribute('data-pc-free') === 'true',
      isPinned: el.getAttribute('data-pc-pinned') === 'true' || cs.position === 'sticky' || Array.from(el.querySelectorAll('*')).some((c) => getComputedStyle(c).position === 'sticky'),
      hasTextRotator: !!el.querySelector('.pc-word-rotator'),
      rotatorWords: (el.querySelector('.pc-word-rotator')?.getAttribute('data-pc-words') || '').replace(/\|/g, ', '),
      flipHideText: fxTarget.getAttribute('data-pc-flip-hide-text') === 'true',
      flipBackText: fxTarget.getAttribute('data-pc-flip-back') || '',
      sectionShape: el.getAttribute('data-pc-shape') || 'rect',
      color: rgbToHex(cs.color) || '#111111',
      backgroundColor: rgbToHex(fxCs.backgroundColor) || '',
      borderColor: rgbToHex(fxCs.borderTopColor) || '#18181b',
      borderWidth: Math.round(parseFloat(fxCs.borderTopWidth) || 0),
      borderRadius: Math.round(parseFloat(fxCs.borderRadius) || 0),
      paddingTop: parseFloat(cs.paddingTop) || 0,
      paddingBottom: parseFloat(cs.paddingBottom) || 0,
      paddingLeft: parseFloat(cs.paddingLeft) || 0,
      paddingRight: parseFloat(cs.paddingRight) || 0,
      opacity: parseFloat(cs.opacity),
      boxShadow: fxCs.boxShadow === 'none' ? '' : fxCs.boxShadow,
      isImage,
      imageSrc,
      objectFit: cs.objectFit || 'cover',
      isLink,
      href: linkEl ? linkEl.getAttribute('href') || '' : '',
      targetBlank: linkEl ? linkEl.getAttribute('target') === '_blank' : false,
      isSvg,
      similarCount: findSimilarElements(el).length,
      is3d,
      hasStageSwitcher: isNearStage,
      activeStage: isNearStage ? Number(stageObj.getAttribute('data-stage') || '1') : 1,
      stageCount: isNearStage ? stageBtns.length : 0,
      detectedFeatures,
      marqueeSpeed: parseInt(marqueeDurRaw, 10) || 24,
      ...readElementTransform(el),
      lid: el.getAttribute('data-pc-lid') || null,
      activeEffect: activeFx,
    };
  }

  // Remove editor-only attributes/nodes so the agent gets clean, small HTML.
  function stripPcAttrs(root) {
    root.querySelectorAll('[data-pc-internal="true"]').forEach((n) => n.remove());
    [root, ...root.querySelectorAll('*')].forEach((n) => {
      [...n.attributes].forEach((a) => {
        if (a.name.startsWith('data-pc-') || a.name === 'contenteditable') n.removeAttribute(a.name);
      });
    });
    return root;
  }

  // Insert AI/pasted HTML in place of `target`. Handles <style> (moved to <head>),
  // <script> (re-created so it runs) and several sibling elements.
  // Returns { first, nodes, extras } (extras = styles/scripts added outside `nodes`), or null.
  function insertAiFragment(target, html) {
    const tpl = document.createElement('template');
    tpl.innerHTML = String(html).trim();
    const styles = [];
    const scripts = [];
    const nodes = [];
    [...tpl.content.childNodes].forEach((n) => {
      if (n.nodeType === 1 && n.tagName === 'STYLE') styles.push(n);
      else if (n.nodeType === 1 && n.tagName === 'SCRIPT') scripts.push(n);
      else if (n.nodeType === 1 || (n.nodeType === 3 && n.textContent.trim())) nodes.push(n);
    });
    // nested scripts inside elements also need re-creation to execute
    nodes.forEach((n) => {
      if (n.nodeType === 1) n.querySelectorAll('script').forEach((sc) => scripts.push(sc));
    });
    if (nodes.length === 0) return null;
    const extras = [];
    styles.forEach((st) => {
      st.setAttribute('data-pc-ai', 'true');
      document.head.appendChild(st);
      extras.push(st);
    });
    target.replaceWith(...nodes);
    scripts.forEach((old) => {
      const sc = document.createElement('script');
      [...old.attributes].forEach((a) => sc.setAttribute(a.name, a.value));
      sc.textContent = old.textContent;
      if (old.parentNode && old.parentNode !== tpl.content) old.replaceWith(sc);
      else {
        (nodes[nodes.length - 1].parentNode || document.body).insertBefore(sc, nodes[nodes.length - 1].nextSibling);
        extras.push(sc);
      }
    });
    const first = nodes.find((n) => n.nodeType === 1) || null;
    if (first) getOrAssignLid(first);
    return { first, nodes, extras };
  }

  // Live AI swaps awaiting Aceitar/Descartar: id → { original, nodes, extras }
  const aiSwaps = {};

  function removeAiInserted(rec) {
    rec.nodes.forEach((n) => n.remove());
    rec.extras.forEach((n) => n.remove());
  }

  function afterAiChange(el) {
    selectedEl = el || null;
    notifyDirty();
    setTimeout(() => {
      updateBoxes();
      if (el) {
        try {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } catch {}
        post('ELEMENT_SELECTED', describeSelected(el));
      }
    }, 80);
  }

  function pushUndo() {
    undoStack.push(serializeCleanHtml());
    if (undoStack.length > 30) undoStack.shift();
    redoStack = [];
    post('HISTORY_STATE', { canUndo: undoStack.length > 0, canRedo: redoStack.length > 0 });
  }

  function serializeCleanHtml() {
    const clone = document.documentElement.cloneNode(true);
    clone.querySelectorAll('[data-pc-internal="true"]').forEach((n) => n.remove());
    clone.querySelectorAll('script[src="/__editor_bridge.js"]').forEach((n) => n.remove());
    clone.querySelectorAll('[data-pc-sid]').forEach((n) => n.removeAttribute('data-pc-sid'));
    clone.querySelectorAll('[data-pc-lid]').forEach((n) => n.removeAttribute('data-pc-lid'));
    clone.querySelectorAll('[data-pc-locked]').forEach((n) => n.removeAttribute('data-pc-locked'));
    clone.querySelectorAll('[data-pc-swap]').forEach((n) => n.removeAttribute('data-pc-swap'));
    clone.querySelectorAll('[data-pc-ai]').forEach((n) => n.removeAttribute('data-pc-ai'));
    clone.querySelectorAll('[data-pc-orig-css]').forEach((n) => n.removeAttribute('data-pc-orig-css'));
    clone.querySelectorAll('[data-pc-orig-style]').forEach((n) => n.removeAttribute('data-pc-orig-style'));
    clone.querySelectorAll('[data-pc-editing]').forEach((n) => {
      n.removeAttribute('data-pc-editing');
      n.removeAttribute('contenteditable');
    });
    clone.querySelectorAll('[data-pc-hidden="true"]').forEach((n) => {
      n.removeAttribute('data-pc-hidden');
      n.style.display = 'none';
    });
    return '<!doctype html>\n' + clone.outerHTML;
  }

  function notifyDirty() {
    post('DIRTY', { sections: scanSections(), selected: describeSelected(selectedEl) });
  }

  function stopInlineEdit() {
    if (!isInlineEditing || !selectedEl) return;
    isInlineEditing = false;
    selectedEl.removeAttribute('contenteditable');
    selectedEl.removeAttribute('data-pc-editing');
    notifyDirty();
    updateBoxes();
  }

  // Adaptive starter sections that inherit page colors & typography
  function buildStarterSectionHtml(kind) {
    const cs = getComputedStyle(document.body);
    const ink = cs.color || '#18181b';
    const font = cs.fontFamily || 'system-ui, sans-serif';
    const baseStyle = `padding:72px 24px;font-family:${font};color:${ink};`;
    const wrapStyle = `max-width:1120px;margin:0 auto;`;
    const cardStyle = `padding:24px;border-radius:14px;border:1px solid rgba(0,0,0,0.1);background:rgba(255,255,255,0.65);`;

    if (kind === 'cards') {
      return `<section style="${baseStyle}">
        <div style="${wrapStyle}">
          <h2 style="font-size:32px;line-height:1.15;margin:0 0 10px;letter-spacing:-0.02em;">Por que escolher esta solução</h2>
          <p style="font-size:16px;opacity:0.75;margin:0 0 32px;max-width:560px;">Clique duas vezes em qualquer texto para editar ou remova um card sem quebrar o alinhamento.</p>
          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;">
            <div style="${cardStyle}"><h3 style="margin:0 0 8px;font-size:18px;">Rápido de começar</h3><p style="margin:0;opacity:0.78;font-size:14.5px;line-height:1.55;">Configure em minutos sem depender de equipe técnica.</p></div>
            <div style="${cardStyle}"><h3 style="margin:0 0 8px;font-size:18px;">Resultado previsível</h3><p style="margin:0;opacity:0.78;font-size:14.5px;line-height:1.55;">Acompanhe tudo em um só lugar com clareza total.</p></div>
            <div style="${cardStyle}"><h3 style="margin:0 0 8px;font-size:18px;">Suporte humano</h3><p style="margin:0;opacity:0.78;font-size:14.5px;line-height:1.55;">Atendimento direto quando você precisar ajustar algo.</p></div>
          </div>
        </div>
      </section>`;
    }

    if (kind === 'cta') {
      return `<section style="${baseStyle}">
        <div style="${wrapStyle};padding:48px 36px;border-radius:18px;border:1px solid rgba(0,0,0,0.1);background:rgba(255,255,255,0.72);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px;">
          <div style="max-width:600px;">
            <h2 style="font-size:30px;line-height:1.15;margin:0 0 8px;letter-spacing:-0.02em;">Pronto para dar o próximo passo?</h2>
            <p style="margin:0;opacity:0.76;font-size:15.5px;">Comece hoje mesmo e veja a diferença na prática.</p>
          </div>
          <a href="#inicio" style="display:inline-flex;align-items:center;justify-content:center;padding:14px 26px;border-radius:999px;background:${ink};color:#ffffff;font-weight:600;font-size:15px;text-decoration:none;">Começar agora</a>
        </div>
      </section>`;
    }

    return `<section style="${baseStyle}">
      <div style="${wrapStyle};max-width:760px;">
        <h2 style="font-size:30px;line-height:1.15;margin:0 0 12px;letter-spacing:-0.02em;">Nova seção de conteúdo</h2>
        <p style="font-size:16px;line-height:1.65;opacity:0.8;margin:0;">Dê um duplo clique para escrever o seu texto aqui ou arraste esta seção para qualquer posição da página.</p>
      </div>
    </section>`;
  }

  // Event listeners
  document.addEventListener(
    'mousemove',
    (e) => {
      if (mode !== 'edit' || isInlineEditing) return;
      const rawTarget = document.elementFromPoint(e.clientX, e.clientY);
      const target = resolveSmartTarget(rawTarget);
      if (!target || isInternal(target) || target === document.body || target === document.documentElement) {
        hoveredEl = null;
      } else {
        hoveredEl = target;
      }
      updateBoxes();
    },
    true
  );

  document.addEventListener(
    'click',
    (e) => {
      if (mode === 'preview' || (focusState && focusState.testing)) return;
      const rawTarget = e.target;
      if (isInternal(rawTarget)) return;
      if (isInlineEditing && selectedEl && selectedEl.contains(rawTarget)) return;

      e.preventDefault();
      e.stopPropagation();

      if (isInlineEditing) stopInlineEdit();

      const target = resolveSmartTarget(rawTarget) || rawTarget;
      if (target.getAttribute('data-pc-locked') === 'true') return;

      if (mode === 'annotate') {
        const r = target.getBoundingClientRect();
        const rx = r.width > 0 ? Math.max(0.05, Math.min(0.95, (e.clientX - r.left) / r.width)) : 0.5;
        const ry = r.height > 0 ? Math.max(0.05, Math.min(0.95, (e.clientY - r.top) / r.height)) : 0.5;
        const parentSec = target.closest('[data-pc-sid]');
        post('CREATE_PIN_REQUEST', {
          selector: getCssSelector(target),
          tag: target.tagName.toLowerCase(),
          textSnippet: (target.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 90),
          sectionLabel: parentSec ? getSectionLabel(parentSec, 0) : '',
          rx,
          ry,
        });
        return;
      }

      selectedEl = target;
      updateBoxes();
      post('ELEMENT_SELECTED', describeSelected(selectedEl));
    },
    true
  );

  document.addEventListener(
    'dblclick',
    (e) => {
      if (mode !== 'edit') return;
      const target = e.target;
      if (isInternal(target)) return;
      e.preventDefault();
      e.stopPropagation();
      selectedEl = target;
      pushUndo();
      isInlineEditing = true;
      selectedEl.setAttribute('contenteditable', 'true');
      selectedEl.setAttribute('data-pc-editing', 'true');
      selectedEl.focus();
      updateBoxes();
    },
    true
  );

  document.addEventListener('keydown', (e) => {
    const tag = (document.activeElement?.tagName || '').toLowerCase();
    const typing = isInlineEditing || tag === 'input' || tag === 'textarea';

    if (e.key === 'Escape') {
      if (isInlineEditing) stopInlineEdit();
      else if (selectedEl) {
        selectedEl = null;
        updateBoxes();
        post('ELEMENT_SELECTED', null);
      }
      return;
    }

    if (typing) return;

    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === 'c' && selectedEl) {
      e.preventDefault();
      const clone = selectedEl.cloneNode(true);
      clone.removeAttribute('data-pc-sid');
      clone.removeAttribute('data-pc-lid');
      clipboardHtml = clone.outerHTML;
      post('TOAST', { message: 'Elemento copiado (Ctrl+C)' });
      return;
    }
    if (mod && e.key.toLowerCase() === 'v' && clipboardHtml) {
      e.preventDefault();
      pushUndo();
      const tpl = document.createElement('template');
      tpl.innerHTML = clipboardHtml.trim();
      const node = tpl.content.firstElementChild;
      if (node) {
        if (selectedEl && selectedEl.parentElement && selectedEl !== document.body) {
          selectedEl.parentElement.insertBefore(node, selectedEl.nextSibling);
          repairParentLayout(selectedEl.parentElement);
        } else {
          const main = document.querySelector('main') || document.body;
          main.appendChild(node);
        }
        selectedEl = node;
        notifyDirty();
        updateBoxes();
        post('TOAST', { message: 'Elemento colado (Ctrl+V)' });
      }
      return;
    }
    if (mod && e.key.toLowerCase() === 'z' && !e.shiftKey) {
      e.preventDefault();
      if (undoStack.length > 0) {
        redoStack.push(serializeCleanHtml());
        restoreSnapshot(undoStack.pop());
      }
      return;
    }
    if (mod && (e.key.toLowerCase() === 'y' || (e.key.toLowerCase() === 'z' && e.shiftKey))) {
      e.preventDefault();
      if (redoStack.length > 0) {
        undoStack.push(serializeCleanHtml());
        restoreSnapshot(redoStack.pop());
      }
      return;
    }
    if ((e.key === 'Delete' || e.key === 'Backspace') && selectedEl && selectedEl !== document.body) {
      e.preventDefault();
      safeRemoveElement(selectedEl);
    }
  });

  window.addEventListener('scroll', updateBoxes, true);
  window.addEventListener('resize', updateBoxes);

  window.addEventListener('message', (e) => {
    const msg = e.data;
    if (!msg || msg.source !== 'pagecraft-editor') return;

    switch (msg.type) {
      case 'SET_MODE': {
        if (isInlineEditing) stopInlineEdit();
        mode = msg.payload.mode;
        if (mode !== 'edit') hoveredEl = null;
        if (mode === 'sketch') {
          ensureOverlaysMounted();
          sketchCanvas.style.display = 'block';
          resizeSketchCanvas();
        } else {
          sketchCanvas.style.display = 'none';
        }
        updateBoxes();
        break;
      }
      case 'SET_SKETCH_COLOR': {
        sketchColor = msg.payload?.color || '#ef4444';
        break;
      }
      case 'UNDO_SKETCH': {
        sketchStrokes.pop();
        redrawSketch();
        post('SKETCH_UPDATED', { strokeCount: sketchStrokes.length });
        break;
      }
      case 'CLEAR_SKETCH': {
        sketchStrokes = [];
        redrawSketch();
        post('SKETCH_UPDATED', { strokeCount: 0 });
        break;
      }
      case 'EXPORT_SKETCH': {
        const dataUrl = sketchCanvas.toDataURL('image/png');
        post('SKETCH_EXPORTED', { dataUrl, strokeCount: sketchStrokes.length });
        break;
      }
      case 'TOGGLE_DETACH': {
        if (!selectedEl) break;
        pushUndo();
        const isFree = selectedEl.getAttribute('data-pc-free') === 'true';
        if (isFree) {
          selectedEl.removeAttribute('data-pc-free');
          applyElementTransform(selectedEl, { tx: 0, ty: 0 }, false);
        } else {
          selectedEl.setAttribute('data-pc-free', 'true');
        }
        updateBoxes();
        notifyDirty();
        break;
      }
      case 'SET_UI_LEVEL': {
        uiLevel = msg.payload.level === 'advanced' ? 'advanced' : 'simple';
        updateBoxes();
        break;
      }
      case 'CLEAR_SELECTION': {
        if (isInlineEditing) stopInlineEdit();
        selectedEl = null;
        updateBoxes();
        break;
      }
      case 'SELECT_LAYER': {
        const el = document.querySelector(`[data-pc-lid="${msg.payload?.lid}"]`);
        if (el) {
          if (!focusState) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          selectedEl = el;
          setTimeout(() => {
            updateBoxes();
            post('ELEMENT_SELECTED', describeSelected(selectedEl));
          }, 120);
        }
        break;
      }
      case 'TOGGLE_LAYER_VISIBILITY': {
        const el = document.querySelector(`[data-pc-lid="${msg.payload?.lid}"]`);
        if (el) {
          pushUndo();
          const hidden = el.getAttribute('data-pc-hidden') === 'true';
          if (hidden) el.removeAttribute('data-pc-hidden');
          else el.setAttribute('data-pc-hidden', 'true');
          notifyDirty();
          updateBoxes();
        }
        break;
      }
      case 'TOGGLE_LAYER_LOCK': {
        const el = document.querySelector(`[data-pc-lid="${msg.payload?.lid}"]`);
        if (el) {
          const locked = el.getAttribute('data-pc-locked') === 'true';
          if (locked) el.removeAttribute('data-pc-locked');
          else el.setAttribute('data-pc-locked', 'true');
          notifyDirty();
        }
        break;
      }
      case 'ENTER_FOCUS_MODE': {
        if (selectedEl) enterFocusMode(selectedEl);
        break;
      }
      case 'SET_FOCUS_ZOOM': {
        if (focusState) {
          const z = Number(msg.payload?.zoom) || 1;
          focusState.zoom = z;
          focusState.stage.style.transform = `scale(${z})`;
          setTimeout(updateBoxes, 180);
        }
        break;
      }
      case 'TOGGLE_FOCUS_TEST': {
        if (focusState) {
          focusState.testing = Boolean(msg.payload?.testing);
          if (focusState.testing) {
            hoverBox.style.display = 'none';
            selectBox.style.display = 'none';
            floatBar.style.display = 'none';
          } else {
            updateBoxes();
          }
        }
        break;
      }
      case 'CONFIRM_FOCUS_MODE': {
        confirmFocusMode();
        break;
      }
      case 'CANCEL_FOCUS_MODE': {
        cancelFocusMode();
        break;
      }
      case 'APPLY_ELEMENT_EFFECT': {
        if (selectedEl) applyElementEffect(selectedEl, msg.payload?.effect || 'none', msg.payload || {});
        break;
      }
      case 'RESET_UI_PRESET': {
        if (selectedEl) resetUiPreset(selectedEl);
        break;
      }
      case 'RESIZE_ELEMENT_WIDTH': {
        if (selectedEl) {
          pushUndo();
          resizeElementWidthSafe(selectedEl, Number(msg.payload?.width) || 320);
          notifyDirty();
          updateBoxes();
        }
        break;
      }
      case 'SET_SNAP_ENABLED': {
        snapEnabled = Boolean(msg.payload?.enabled);
        break;
      }
      case 'UPDATE_PAGE_BACKGROUND': {
        applyPageBackground(msg.payload);
        break;
      }
      case 'UPDATE_SECTION_BACKGROUND': {
        if (selectedEl) applySectionBackground(selectedEl, msg.payload);
        break;
      }
      case 'APPLY_TEXT_ROTATOR': {
        if (selectedEl) applyTextRotator(selectedEl, msg.payload || {});
        break;
      }
      case 'APPLY_FLIP_OPTIONS': {
        if (selectedEl) applyFlipOptions(selectedEl, msg.payload || {});
        break;
      }
      case 'SET_SCROLL_PIN': {
        if (selectedEl) setScrollPin(selectedEl, Boolean(msg.payload?.pinned));
        break;
      }
      case 'APPLY_SECTION_SHAPE': {
        if (selectedEl) applySectionShape(selectedEl, msg.payload?.shape || 'rect');
        break;
      }
      case 'APPLY_CARD_SHAPE': {
        if (selectedEl) {
          ensureFxStyles();
          pushUndo();
          const target = resolveEffectTarget(selectedEl);
          const sh = msg.payload?.shape || 'default';
          if (sh === 'default') target.removeAttribute('data-pc-card-shape');
          else target.setAttribute('data-pc-card-shape', sh);
          notifyDirty();
          updateBoxes();
        }
        break;
      }
      case 'TOGGLE_SECTION_DOTS': {
        pushUndo();
        const scope = (selectedEl && selectedEl.closest('[data-pc-sid]')) || document;
        const dots = scope.querySelectorAll('.dots');
        const hide = Boolean(msg.payload?.hide);
        dots.forEach((d) => {
          d.style.display = hide ? 'none' : '';
        });
        notifyDirty();
        break;
      }
      case 'RESIZE_SECTION_HEIGHT': {
        if (selectedEl) {
          pushUndo();
          const h = Math.max(48, Math.min(2000, Number(msg.payload?.height) || 400));
          selectedEl.style.minHeight = h + 'px';
          notifyDirty();
          updateBoxes();
        }
        break;
      }
      case 'SET_3D_STAGE': {
        const stageNum = Number(msg.payload?.stage) || 1;
        const btn = document.querySelector(`#switcher button[data-go="${stageNum}"]`);
        if (btn) btn.click();
        setTimeout(updateBoxes, 160);
        break;
      }
      case 'EXTRACT_ELEMENT_PRESET': {
        if (!selectedEl) break;
        const target = resolveEffectTarget(selectedEl);
        const cs = getComputedStyle(target);
        const fx = selectedEl.getAttribute('data-pc-fx') || target.getAttribute('data-pc-fx') || 'none';
        const styles = {};
        if (cs.backgroundImage && cs.backgroundImage !== 'none') styles.background = cs.backgroundImage;
        else if (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)') styles.background = cs.backgroundColor;
        if (cs.color) styles.color = cs.color;
        if (cs.borderTopWidth && parseFloat(cs.borderTopWidth) > 0) {
          styles.border = `${cs.borderTopWidth} ${cs.borderTopStyle || 'solid'} ${cs.borderTopColor}`;
        }
        if (cs.borderRadius && cs.borderRadius !== '0px') styles.borderRadius = cs.borderRadius;
        if (cs.boxShadow && cs.boxShadow !== 'none') styles.boxShadow = cs.boxShadow;
        if (cs.backdropFilter && cs.backdropFilter !== 'none') styles.backdropFilter = cs.backdropFilter;
        if (fx && fx !== 'none') styles.dataPcFx = fx;
        post('ELEMENT_PRESET_EXTRACTED', {
          name: msg.payload?.name || getFriendlyElementName(selectedEl),
          kind: selectedEl.tagName === 'A' || selectedEl.tagName === 'BUTTON' ? 'button' : 'card',
          styles,
          effect: fx,
        });
        break;
      }
      case 'COPY_EFFECT': {
        if (!selectedEl) break;
        const cs = getComputedStyle(selectedEl);
        effectClipboard = {
          fx: selectedEl.getAttribute('data-pc-fx') || 'none',
          boxShadow: selectedEl.style.boxShadow || (cs.boxShadow !== 'none' ? cs.boxShadow : ''),
          borderRadius: selectedEl.style.borderRadius || cs.borderRadius,
          border: selectedEl.style.border || '',
          backdropFilter: selectedEl.style.backdropFilter || '',
          background: selectedEl.style.background || '',
        };
        post('EFFECT_COPIED', { hasEffect: true });
        post('TOAST', { message: 'Efeito e acabamento copiados — clique em outro card e cole' });
        break;
      }
      case 'PASTE_EFFECT': {
        if (!selectedEl || !effectClipboard) break;
        ensureFxStyles();
        pushUndo();
        if (effectClipboard.fx && effectClipboard.fx !== 'none') {
          selectedEl.setAttribute('data-pc-fx', effectClipboard.fx);
        } else {
          selectedEl.removeAttribute('data-pc-fx');
        }
        if (effectClipboard.boxShadow) selectedEl.style.boxShadow = effectClipboard.boxShadow;
        if (effectClipboard.borderRadius) selectedEl.style.borderRadius = effectClipboard.borderRadius;
        if (effectClipboard.border) selectedEl.style.border = effectClipboard.border;
        if (effectClipboard.backdropFilter) selectedEl.style.backdropFilter = effectClipboard.backdropFilter;
        if (effectClipboard.background) selectedEl.style.background = effectClipboard.background;
        notifyDirty();
        updateBoxes();
        post('TOAST', { message: 'Efeito colado no elemento' });
        break;
      }
      case 'PREVIEW_UI_PRESET': {
        previewUiPreset(msg.payload?.styles);
        break;
      }
      case 'CLEAR_UI_PREVIEW': {
        restoreUiPreviewBackup();
        break;
      }
      case 'APPLY_UI_PRESET': {
        commitUiPreset(msg.payload?.styles);
        break;
      }
      case 'APPLY_SECTION_VARIANT': {
        const { sid, variantId } = msg.payload || {};
        if (sid && variantId) {
          applySectionVariant(sid, variantId);
        }
        break;
      }
      case 'SELECT_SECTION': {
        const el = document.querySelector(`[data-pc-sid="${msg.payload.sid}"]`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          selectedEl = el;
          setTimeout(() => {
            updateBoxes();
            post('ELEMENT_SELECTED', describeSelected(selectedEl));
          }, 260);
        }
        break;
      }
      case 'REORDER_SECTIONS': {
        const { fromSid, toSid } = msg.payload;
        const fromEl = document.querySelector(`[data-pc-sid="${fromSid}"]`);
        const toEl = document.querySelector(`[data-pc-sid="${toSid}"]`);
        if (fromEl && toEl && fromEl !== toEl && fromEl.parentElement) {
          pushUndo();
          const toParent = toEl.parentElement;
          const all = [...toParent.children];
          const fromIdx = all.indexOf(fromEl);
          const toIdx = all.indexOf(toEl);
          if (fromIdx !== -1 && fromIdx < toIdx) {
            toParent.insertBefore(fromEl, toEl.nextSibling);
          } else {
            toParent.insertBefore(fromEl, toEl);
          }
          notifyDirty();
          updateBoxes();
        }
        break;
      }
      case 'DUPLICATE_SECTION': {
        const el = document.querySelector(`[data-pc-sid="${msg.payload.sid}"]`);
        if (el) safeDuplicateElement(el);
        break;
      }
      case 'DELETE_SECTION': {
        const el = document.querySelector(`[data-pc-sid="${msg.payload.sid}"]`);
        if (el) safeRemoveElement(el);
        break;
      }
      case 'TOGGLE_SECTION_VISIBILITY': {
        const el = document.querySelector(`[data-pc-sid="${msg.payload.sid}"]`);
        if (el) {
          pushUndo();
          const hidden = el.getAttribute('data-pc-hidden') === 'true';
          if (hidden) el.removeAttribute('data-pc-hidden');
          else el.setAttribute('data-pc-hidden', 'true');
          notifyDirty();
          updateBoxes();
        }
        break;
      }
      case 'GET_SECTION_HTML': {
        const el = document.querySelector(`[data-pc-sid="${msg.payload.sid}"]`);
        if (el) {
          const clone = el.cloneNode(true);
          clone.removeAttribute('data-pc-sid');
          post('SECTION_HTML_RESULT', {
            sid: msg.payload.sid,
            label: getSectionLabel(el, 0),
            html: clone.outerHTML,
          });
        }
        break;
      }
      case 'INSERT_BLOCK': {
        const html = msg.payload?.html || buildStarterSectionHtml(msg.payload?.kind || 'cards');
        pushUndo();
        const tpl = document.createElement('template');
        tpl.innerHTML = html.trim();
        const node = tpl.content.firstElementChild;
        if (node) {
          const activeSec = selectedEl?.closest('[data-pc-sid]');
          const main = document.querySelector('main');
          const footer = document.querySelector('footer');
          if (activeSec && activeSec.parentElement) {
            activeSec.parentElement.insertBefore(node, activeSec.nextSibling);
          } else if (main) {
            main.appendChild(node);
          } else if (footer && footer.parentElement) {
            footer.parentElement.insertBefore(node, footer);
          } else {
            document.body.appendChild(node);
          }
          selectedEl = node;
          node.scrollIntoView({ behavior: 'smooth', block: 'center' });
          notifyDirty();
          setTimeout(updateBoxes, 260);
        }
        break;
      }
      case 'UPDATE_IMAGE': {
        if (!selectedEl) break;
        const { src, objectFit } = msg.payload || {};
        pushUndo();
        if (selectedEl.tagName === 'IMG') {
          if (src) selectedEl.setAttribute('src', src);
          if (objectFit) selectedEl.style.objectFit = objectFit;
        } else {
          if (src) {
            selectedEl.style.backgroundImage = `url("${src}")`;
            selectedEl.style.backgroundSize = objectFit === 'contain' ? 'contain' : 'cover';
            selectedEl.style.backgroundPosition = 'center';
          }
        }
        notifyDirty();
        updateBoxes();
        break;
      }
      case 'UPDATE_LINK': {
        if (!selectedEl) break;
        const linkEl = selectedEl.tagName === 'A' ? selectedEl : selectedEl.closest('a');
        if (!linkEl) break;
        const { href, targetBlank } = msg.payload || {};
        pushUndo();
        if (typeof href === 'string') linkEl.setAttribute('href', href);
        if (targetBlank) {
          linkEl.setAttribute('target', '_blank');
          linkEl.setAttribute('rel', 'noopener noreferrer');
        } else {
          linkEl.removeAttribute('target');
          linkEl.removeAttribute('rel');
        }
        notifyDirty();
        break;
      }
      case 'REPLACE_SVG': {
        if (!selectedEl) break;
        const svgEl =
          selectedEl.tagName.toLowerCase() === 'svg'
            ? selectedEl
            : selectedEl.closest('svg') || selectedEl.querySelector(':scope > svg');
        if (!svgEl || !msg.payload?.inner) break;
        pushUndo();
        svgEl.setAttribute('viewBox', '0 0 24 24');
        svgEl.setAttribute('fill', 'none');
        svgEl.setAttribute('stroke', 'currentColor');
        svgEl.setAttribute('stroke-width', '1.8');
        svgEl.setAttribute('stroke-linecap', 'round');
        svgEl.setAttribute('stroke-linejoin', 'round');
        svgEl.innerHTML = msg.payload.inner;
        notifyDirty();
        updateBoxes();
        break;
      }
      case 'APPLY_TO_SIMILAR': {
        if (!selectedEl) break;
        const peers = findSimilarElements(selectedEl);
        if (peers.length === 0) break;
        pushUndo();
        const props = ['color', 'backgroundColor', 'borderRadius', 'fontFamily', 'fontSize', 'fontWeight', 'boxShadow', 'paddingTop', 'paddingBottom'];
        for (const peer of peers) {
          for (const p of props) {
            if (selectedEl.style[p]) peer.style[p] = selectedEl.style[p];
          }
        }
        notifyDirty();
        updateBoxes();
        break;
      }
      case 'UPDATE_TRANSFORM': {
        if (!selectedEl) break;
        applyElementTransform(selectedEl, msg.payload || {}, true);
        break;
      }
      case 'RESET_TRANSFORM': {
        if (!selectedEl) break;
        pushUndo();
        ['data-pc-tx', 'data-pc-ty', 'data-pc-scale', 'data-pc-rx', 'data-pc-ry', 'data-pc-rz'].forEach((a) =>
          selectedEl.removeAttribute(a)
        );
        selectedEl.style.removeProperty('transform');
        notifyDirty();
        updateBoxes();
        break;
      }
      case 'REPLACE_SELECTED_HTML': {
        if (!selectedEl || !msg.payload?.html) break;
        pushUndo();
        const nextNode = insertAiFragment(selectedEl, msg.payload.html)?.first;
        if (nextNode) {
          selectedEl = nextNode;
          notifyDirty();
          setTimeout(updateBoxes, 80);
        }
        break;
      }
      case 'APPLY_AI_SWAP': {
        const { token, selector, html, id } = msg.payload || {};
        if (!html) {
          post('AI_SWAP_RESULT', { id, ok: false, reason: 'HTML vazio' });
          break;
        }
        const rec = aiSwaps[id];
        if (rec) {
          // Switching variant: swap what we inserted, keep the original for Descartar.
          const anchor = rec.nodes.find((n) => n.isConnected);
          if (!anchor) {
            post('AI_SWAP_RESULT', { id, ok: false, reason: 'O elemento sumiu da página' });
            break;
          }
          const ph = document.createComment('pc');
          anchor.before(ph);
          removeAiInserted(rec);
          const res = insertAiFragment(ph, html);
          if (!res) {
            ph.replaceWith(rec.original);
            delete aiSwaps[id];
            post('AI_SWAP_RESULT', { id, ok: false, reason: 'Variação sem HTML' });
            break;
          }
          rec.nodes = res.nodes;
          rec.extras = res.extras;
          afterAiChange(res.first);
          post('AI_SWAP_RESULT', { id, ok: true });
          break;
        }
        let target = token ? document.querySelector(`[data-pc-swap="${token}"]`) : null;
        if (!target && selector) {
          try {
            target = document.querySelector(selector);
          } catch {}
        }
        if (!target) {
          post('AI_SWAP_RESULT', { id, ok: false, reason: 'Elemento não encontrado na página' });
          break;
        }
        pushUndo();
        const res = insertAiFragment(target, html);
        if (!res) {
          post('AI_SWAP_RESULT', { id, ok: false, reason: 'HTML sem elementos' });
          break;
        }
        target.removeAttribute('data-pc-swap');
        aiSwaps[id] = { original: target, nodes: res.nodes, extras: res.extras };
        afterAiChange(res.first);
        post('AI_SWAP_RESULT', { id, ok: true });
        break;
      }
      case 'DISCARD_AI_SWAP': {
        const rec = aiSwaps[msg.payload?.id];
        if (!rec) break;
        const anchor = rec.nodes.find((n) => n.isConnected);
        if (anchor) anchor.before(rec.original);
        removeAiInserted(rec);
        delete aiSwaps[msg.payload.id];
        afterAiChange(rec.original.isConnected ? rec.original : null);
        break;
      }
      case 'ACCEPT_AI_SWAP': {
        delete aiSwaps[msg.payload?.id];
        break;
      }
      case 'APPLY_SCROLL_EFFECT': {
        applyScrollEffect(msg.payload?.effect || 'original');
        break;
      }
      case 'APPLY_TYPOGRAPHY_PAIR': {
        const { headingFont, bodyFont } = msg.payload || {};
        if (!headingFont && !bodyFont) break;
        pushUndo();
        if (headingFont) loadGoogleFontIfNeeded(headingFont);
        if (bodyFont) loadGoogleFontIfNeeded(bodyFont);
        let tag = document.getElementById('pc-typo-pair-css');
        if (!tag) {
          tag = document.createElement('style');
          tag.id = 'pc-typo-pair-css';
          document.head.appendChild(tag);
        }
        const hCss = headingFont ? `"${headingFont}", Georgia, serif` : '';
        const bCss = bodyFont ? `"${bodyFont}", system-ui, sans-serif` : '';
        tag.textContent = `
          ${bCss ? `body { font-family: ${bCss} !important; }` : ''}
          ${hCss ? `h1, h2, h3, h4 { font-family: ${hCss} !important; }` : ''}
        `;
        if (bCss) {
          document.documentElement.style.setProperty('--sans', bCss);
          document.body.style.fontFamily = bCss;
        }
        if (hCss) {
          document.documentElement.style.setProperty('--serif', hCss);
        }
        notifyDirty();
        post('TOKENS_SCANNED', scanCssTokens());
        break;
      }
      case 'APPLY_FULL_PALETTE': {
        applyFullPalette(msg.payload || {});
        break;
      }
      case 'UPDATE_ELEMENT_STYLE': {
        if (!selectedEl) break;
        pushUndo();
        const styles = msg.payload || {};
        const surfaceTarget = resolveEffectTarget(selectedEl);
        const surfaceKeys = new Set([
          'background',
          'backgroundColor',
          'border',
          'borderColor',
          'borderWidth',
          'borderStyle',
          'borderRadius',
          'boxShadow',
          'backdropFilter',
        ]);
        for (const [k, v] of Object.entries(styles)) {
          const dest = surfaceKeys.has(k) ? surfaceTarget : selectedEl;
          dest.style[k] = v;
        }
        if (styles.fontFamily) loadGoogleFontIfNeeded(styles.fontFamily);
        notifyDirty();
        updateBoxes();
        break;
      }
      case 'UPDATE_ELEMENT_TEXT': {
        if (!selectedEl) break;
        pushUndo();
        selectedEl.textContent = msg.payload.text;
        notifyDirty();
        updateBoxes();
        break;
      }
      case 'DELETE_SELECTED': {
        if (selectedEl) safeRemoveElement(selectedEl);
        break;
      }
      case 'DUPLICATE_SELECTED': {
        if (selectedEl) safeDuplicateElement(selectedEl);
        break;
      }
      case 'SELECT_PARENT': {
        if (selectedEl && selectedEl.parentElement && selectedEl.parentElement !== document.body) {
          selectedEl = selectedEl.parentElement;
          updateBoxes();
          post('ELEMENT_SELECTED', describeSelected(selectedEl));
        }
        break;
      }
      case 'REQUEST_SWAP_SELECTED': {
        if (!selectedEl) break;
        const swapToken = selectedEl.getAttribute('data-pc-swap') || 'sw_' + Date.now().toString(36);
        selectedEl.setAttribute('data-pc-swap', swapToken);
        const clone = stripPcAttrs(selectedEl.cloneNode(true));
        const parentContainer = selectedEl.closest('[data-pc-sid]') || selectedEl.parentElement;
        let parentStructureHtml = '';
        if (parentContainer && parentContainer !== selectedEl && parentContainer !== document.body) {
          const pClone = stripPcAttrs(parentContainer.cloneNode(true));
          parentStructureHtml = pClone.outerHTML.slice(0, 3200);
        }
        const scanned = scanCssTokens();
        post('SWAP_ELEMENT_REQUEST', {
          swapToken,
          designDna: (() => {
            try {
              return buildDesignDna();
            } catch {
              return '';
            }
          })(),
          selector: getCssSelector(selectedEl),
          friendlyName: getFriendlyElementName(selectedEl),
          is3d: detectIs3d(selectedEl),
          elementHtml: clone.outerHTML,
          totalHtmlChars: document.documentElement.outerHTML.length,
          palette: readPagePalette(),
          pageContext: {
            bodyBg: scanned.bodyBg,
            bodyColor: scanned.bodyColor,
            bodyFont: scanned.bodyFont,
            cssVars: scanned.tokens || [],
          },
          parentStructureHtml,
        });
        break;
      }
      case 'REQUEST_PIN_SELECTED': {
        if (!selectedEl) break;
        const parentSec = selectedEl.closest('[data-pc-sid]');
        post('CREATE_PIN_REQUEST', {
          selector: getCssSelector(selectedEl),
          tag: selectedEl.tagName.toLowerCase(),
          textSnippet: (selectedEl.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 90),
          sectionLabel: parentSec ? getSectionLabel(parentSec, 0) : '',
          rx: 0.5,
          ry: 0.25,
        });
        break;
      }
      case 'UPDATE_ROOT_TOKEN': {
        const { name, value } = msg.payload;
        pushUndo();
        document.documentElement.style.setProperty(name, value);
        if (/sans|serif|mono|font/i.test(name)) loadGoogleFontIfNeeded(value);
        notifyDirty();
        break;
      }
      case 'UPDATE_BODY_STYLE': {
        pushUndo();
        const styles = msg.payload || {};
        for (const [k, v] of Object.entries(styles)) {
          document.body.style[k] = v;
        }
        if (styles.fontFamily) loadGoogleFontIfNeeded(styles.fontFamily);
        notifyDirty();
        break;
      }
      case 'APPLY_STYLE_PRESET': {
        const { tokens, bodyBg, bodyColor, bodyFont } = msg.payload;
        pushUndo();
        if (Array.isArray(tokens)) {
          for (const t of tokens) document.documentElement.style.setProperty(t.name, t.value);
        }
        if (bodyBg) document.body.style.backgroundColor = bodyBg;
        if (bodyColor) document.body.style.color = bodyColor;
        if (bodyFont) {
          document.body.style.fontFamily = bodyFont;
          loadGoogleFontIfNeeded(bodyFont);
        }
        notifyDirty();
        post('TOKENS_SCANNED', scanCssTokens());
        break;
      }
      case 'SYNC_PINS': {
        pins = Array.isArray(msg.payload) ? msg.payload : [];
        renderPins();
        break;
      }
      case 'FOCUS_SELECTOR': {
        try {
          const el = document.querySelector(msg.payload.selector);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            selectedEl = el;
            setTimeout(() => {
              updateBoxes();
              post('ELEMENT_SELECTED', describeSelected(selectedEl));
            }, 260);
          }
        } catch {}
        break;
      }
      case 'REQUEST_EXPORT_HTML': {
        post('EXPORT_HTML_RESULT', {
          requestId: msg.payload?.requestId || 'save',
          html: serializeCleanHtml(),
        });
        break;
      }
      case 'UNDO': {
        if (undoStack.length === 0) break;
        redoStack.push(serializeCleanHtml());
        const prev = undoStack.pop();
        restoreSnapshot(prev);
        break;
      }
      case 'REDO': {
        if (redoStack.length === 0) break;
        undoStack.push(serializeCleanHtml());
        const next = redoStack.pop();
        restoreSnapshot(next);
        break;
      }
      case 'GET_SCROLL': {
        post('SCROLL_POSITION', { y: window.scrollY });
        break;
      }
      case 'SET_SCROLL': {
        window.scrollTo(0, msg.payload.y || 0);
        break;
      }
    }
  });

  function loadGoogleFontIfNeeded(fontFamily) {
    const primary = String(fontFamily).split(',')[0].replace(/['"]/g, '').trim();
    const skip = ['system-ui', 'sans-serif', 'serif', 'monospace', 'inherit', 'Arial', 'Georgia', 'Verdana'];
    if (!primary || skip.includes(primary)) return;
    const id = 'pc-gfont-' + primary.toLowerCase().replace(/\s+/g, '-');
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(primary) + ':wght@400;500;600;700&display=swap';
    document.head.appendChild(link);
  }

  function restoreSnapshot(html) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    document.body.innerHTML = doc.body.innerHTML;
    selectedEl = null;
    hoveredEl = null;
    ensureOverlaysMounted();
    post('HISTORY_STATE', { canUndo: undoStack.length > 0, canRedo: redoStack.length > 0 });
    notifyDirty();
    updateBoxes();
  }

  function init() {
    ensureOverlaysMounted();
    post('READY', {
      title: document.title,
      sections: scanSections(),
      tokens: scanCssTokens(),
    });
  }

  if (document.readyState === 'complete') init();
  else window.addEventListener('load', init);
})();
