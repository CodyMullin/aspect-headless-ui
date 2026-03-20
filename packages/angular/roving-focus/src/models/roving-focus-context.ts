import { InjectionToken, Signal, WritableSignal } from '@angular/core';

export interface RovingFocusContext {
  readonly orientation: Signal<'horizontal' | 'vertical'>;
  readonly wrap: Signal<boolean>;
  readonly activeId: WritableSignal<string | null>;
  register(id: string, element: HTMLElement): void;
  unregister(id: string): void;
  getItems(): { id: string; element: HTMLElement }[];
  focusNext(): void;
  focusPrev(): void;
  focusFirst(): void;
  focusLast(): void;
}

export const ROVING_FOCUS_CONTEXT = new InjectionToken<RovingFocusContext>('AspectRovingFocusContext');
