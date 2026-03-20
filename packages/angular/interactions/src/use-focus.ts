import { ElementRef, Renderer2, signal, inject, DestroyRef } from '@angular/core';

export function useFocus(elementRef: ElementRef<HTMLElement>) {
  const renderer = inject(Renderer2);
  const destroyRef = inject(DestroyRef);
  const isFocused = signal(false);
  const el = elementRef.nativeElement;

  const unlisten1 = renderer.listen(el, 'focus', () => {
    isFocused.set(true);
    renderer.setAttribute(el, 'data-focus', '');
  });

  const unlisten2 = renderer.listen(el, 'blur', () => {
    isFocused.set(false);
    renderer.removeAttribute(el, 'data-focus');
  });

  destroyRef.onDestroy(() => {
    unlisten1();
    unlisten2();
  });

  return isFocused.asReadonly();
}
