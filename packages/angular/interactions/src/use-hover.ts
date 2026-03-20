import { ElementRef, Renderer2, signal, inject, DestroyRef } from '@angular/core';

export function useHover(elementRef: ElementRef<HTMLElement>) {
  const renderer = inject(Renderer2);
  const destroyRef = inject(DestroyRef);
  const isHovered = signal(false);
  const el = elementRef.nativeElement;

  const unlisten1 = renderer.listen(el, 'pointerenter', () => {
    isHovered.set(true);
    renderer.setAttribute(el, 'data-hover', '');
  });

  const unlisten2 = renderer.listen(el, 'pointerleave', () => {
    isHovered.set(false);
    renderer.removeAttribute(el, 'data-hover');
  });

  destroyRef.onDestroy(() => {
    unlisten1();
    unlisten2();
  });

  return isHovered.asReadonly();
}
