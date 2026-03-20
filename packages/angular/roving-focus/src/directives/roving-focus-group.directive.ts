import { Directive, input, signal } from '@angular/core';
import { ROVING_FOCUS_CONTEXT, RovingFocusContext } from '../models/roving-focus-context';

@Directive({
  selector: '[aspectRovingFocusGroup]',
  standalone: true,
  providers: [
    {
      provide: ROVING_FOCUS_CONTEXT,
      useExisting: AspectRovingFocusGroup,
    },
  ],
  host: {
    '(keydown)': 'handleKeydown($event)',
  },
})
export class AspectRovingFocusGroup implements RovingFocusContext {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly wrap = input(true);
  readonly activeId = signal<string | null>(null);

  private items = new Map<string, HTMLElement>();

  register(id: string, element: HTMLElement): void {
    this.items.set(id, element);
    if (this.activeId() === null) {
      this.activeId.set(id);
    }
  }

  unregister(id: string): void {
    this.items.delete(id);
    if (this.activeId() === id) {
      const first = this.getItems()[0];
      this.activeId.set(first?.id ?? null);
    }
  }

  getItems(): { id: string; element: HTMLElement }[] {
    return Array.from(this.items.entries()).map(([id, element]) => ({
      id,
      element,
    }));
  }

  focusNext(): void {
    const items = this.getItems();
    const idx = items.findIndex((i) => i.id === this.activeId());
    let next = idx + 1;
    if (next >= items.length) {
      next = this.wrap() ? 0 : items.length - 1;
    }
    this.focusItem(items[next]);
  }

  focusPrev(): void {
    const items = this.getItems();
    const idx = items.findIndex((i) => i.id === this.activeId());
    let prev = idx - 1;
    if (prev < 0) {
      prev = this.wrap() ? items.length - 1 : 0;
    }
    this.focusItem(items[prev]);
  }

  focusFirst(): void {
    const items = this.getItems();
    if (items.length > 0) this.focusItem(items[0]);
  }

  focusLast(): void {
    const items = this.getItems();
    if (items.length > 0) this.focusItem(items[items.length - 1]);
  }

  private focusItem(item: { id: string; element: HTMLElement }): void {
    if (!item) return;
    this.activeId.set(item.id);
    item.element.focus();
  }

  protected handleKeydown(event: KeyboardEvent): void {
    const dir = this.orientation();
    const nextKey = dir === 'horizontal' ? 'ArrowRight' : 'ArrowDown';
    const prevKey = dir === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';

    switch (event.key) {
      case nextKey:
        event.preventDefault();
        this.focusNext();
        break;
      case prevKey:
        event.preventDefault();
        this.focusPrev();
        break;
      case 'Home':
        event.preventDefault();
        this.focusFirst();
        break;
      case 'End':
        event.preventDefault();
        this.focusLast();
        break;
    }
  }
}
