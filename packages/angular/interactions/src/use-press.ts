import { ElementRef, Renderer2, signal, inject, DestroyRef } from '@angular/core';

export function usePress(elementRef: ElementRef<HTMLElement>) {
  const renderer = inject(Renderer2);
  const destroyRef = inject(DestroyRef);
  const isPressed = signal(false);
  const el = elementRef.nativeElement;

  const unlisten1 = renderer.listen(el, 'pointerdown', () => {
    isPressed.set(true);
    renderer.setAttribute(el, 'data-press', '');
  });

  const unlisten2 = renderer.listen(el, 'pointerup', () => {
    isPressed.set(false);
    renderer.removeAttribute(el, 'data-press');
  });

  const unlisten3 = renderer.listen(el, 'pointercancel', () => {
    isPressed.set(false);
    renderer.removeAttribute(el, 'data-press');
  });

  destroyRef.onDestroy(() => {
    unlisten1();
    unlisten2();
    unlisten3();
  });

  return isPressed.asReadonly();
}
