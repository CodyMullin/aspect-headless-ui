import { ElementRef, Renderer2, signal, inject, DestroyRef } from '@angular/core';

let hadKeyboardEvent = true;

if (typeof document !== 'undefined') {
  document.addEventListener('keydown', () => (hadKeyboardEvent = true), true);
  document.addEventListener('mousedown', () => (hadKeyboardEvent = false), true);
  document.addEventListener('pointerdown', () => (hadKeyboardEvent = false), true);
  document.addEventListener('touchstart', () => (hadKeyboardEvent = false), true);
}

export function useFocusVisible(elementRef: ElementRef<HTMLElement>) {
  const renderer = inject(Renderer2);
  const destroyRef = inject(DestroyRef);
  const isFocusVisible = signal(false);
  const el = elementRef.nativeElement;

  const unlisten1 = renderer.listen(el, 'focus', () => {
    if (hadKeyboardEvent) {
      isFocusVisible.set(true);
      renderer.setAttribute(el, 'data-focus-visible', '');
    }
  });

  const unlisten2 = renderer.listen(el, 'blur', () => {
    isFocusVisible.set(false);
    renderer.removeAttribute(el, 'data-focus-visible');
  });

  destroyRef.onDestroy(() => {
    unlisten1();
    unlisten2();
  });

  return isFocusVisible.asReadonly();
}
