import { Directive, inject, input, OnDestroy, OnInit, effect } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { FocusTrapStack } from '../services/focus-trap-stack.service';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable]',
].join(', ');

@Directive({
  selector: '[aspectFocusTrap]',
  standalone: true,
  host: {
    '(keydown)': 'handleKeydown($event)',
  },
})
export class AspectFocusTrap implements OnInit, OnDestroy {
  private readonly el = injectElementRef();
  private readonly stack = inject(FocusTrapStack);

  readonly active = input(true);

  private previouslyFocused: HTMLElement | null = null;

  constructor() {
    effect(() => {
      if (this.active()) {
        this.activate();
      } else {
        this.deactivate();
      }
    });
  }

  ngOnInit(): void {
    if (this.active()) {
      this.activate();
    }
  }

  ngOnDestroy(): void {
    this.deactivate();
  }

  private activate(): void {
    this.previouslyFocused = document.activeElement as HTMLElement;
    this.stack.push(this.el.nativeElement);

    const focusable = this.getFocusableElements();
    if (focusable.length > 0) {
      requestAnimationFrame(() => focusable[0].focus());
    }
  }

  private deactivate(): void {
    this.stack.pop(this.el.nativeElement);
    if (this.previouslyFocused && typeof this.previouslyFocused.focus === 'function') {
      this.previouslyFocused.focus();
      this.previouslyFocused = null;
    }
  }

  private getFocusableElements(): HTMLElement[] {
    return Array.from(
      this.el.nativeElement.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    );
  }

  protected handleKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Tab' || !this.active()) return;
    if (!this.stack.isTop(this.el.nativeElement)) return;

    const focusable = this.getFocusableElements();
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
