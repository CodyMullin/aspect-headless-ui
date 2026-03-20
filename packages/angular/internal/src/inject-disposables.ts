import { DestroyRef, inject } from '@angular/core';

export interface Disposables {
  addEventListener<K extends keyof HTMLElementEventMap>(
    target: EventTarget,
    event: K,
    handler: (ev: HTMLElementEventMap[K]) => void,
    options?: AddEventListenerOptions
  ): void;
  addEventListener(
    target: EventTarget,
    event: string,
    handler: EventListenerOrEventListenerObject,
    options?: AddEventListenerOptions
  ): void;
}

export function injectDisposables(): Disposables {
  const destroyRef = inject(DestroyRef);
  const cleanups: (() => void)[] = [];

  destroyRef.onDestroy(() => {
    cleanups.forEach((fn) => fn());
    cleanups.length = 0;
  });

  return {
    addEventListener(
      target: EventTarget,
      event: string,
      handler: EventListenerOrEventListenerObject,
      options?: AddEventListenerOptions
    ): void {
      target.addEventListener(event, handler, options);
      cleanups.push(() => target.removeEventListener(event, handler, options));
    },
  };
}
