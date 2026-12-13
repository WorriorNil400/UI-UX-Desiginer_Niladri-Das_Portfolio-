let supportsDisplayTransition;

function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

export function supportsTopLayerExit() {
  return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
}

export async function closeDialogSmoothly(dialogEl) {
  if (!dialogEl || !dialogEl.open) return;
  if (!supportsTopLayerExit()) {
    dialogEl.setAttribute('data-closing', '');
    const animations = dialogEl.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 350)),
      ]);
    }
    if (!dialogEl.hasAttribute('data-closing')) return;
    dialogEl.removeAttribute('data-closing');
  }
  dialogEl.close();
}

export function attachDialogFallbacks(dialogEl, onClosed) {
  if (!dialogEl) return () => {};
  const cleanups = [];

  const handleCancel = (e) => {
    e.preventDefault();
    closeDialogSmoothly(dialogEl).then(() => onClosed?.());
  };
  dialogEl.addEventListener('cancel', handleCancel);
  cleanups.push(() => dialogEl.removeEventListener('cancel', handleCancel));

  // Fallback for browsers lacking closedby="any"
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = dialogEl.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        closeDialogSmoothly(dialogEl).then(() => onClosed?.());
      }
      pressedOutside = false;
    };
    dialogEl.addEventListener('pointerdown', onDown);
    dialogEl.addEventListener('pointerup', onUp);
    cleanups.push(() => {
      dialogEl.removeEventListener('pointerdown', onDown);
      dialogEl.removeEventListener('pointerup', onUp);
    });
  } else {
    const onPointerDown = (e) => {
      if (e.target === dialogEl) {
        const r = dialogEl.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
          // native closedby handles close, keep smooth state synced
        }
      }
    };
    dialogEl.addEventListener('pointerdown', onPointerDown);
    cleanups.push(() => dialogEl.removeEventListener('pointerdown', onPointerDown));
  }

  return () => cleanups.forEach((fn) => fn());
}
