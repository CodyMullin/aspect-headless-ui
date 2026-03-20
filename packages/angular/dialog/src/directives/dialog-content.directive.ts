import { Directive, inject, OnInit, OnDestroy } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { FocusTrapStack } from '@aspect-ui/angular/focus-trap';
import { ScrollLock } from '@aspect-ui/angular/portal';
import { DIALOG_CONTEXT } from '../models/dialog-context';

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
  selector: '[aspectDialogContent]',
  standalone: true,
  host: {
    'role': 'dialog',
    '[attr.id]': 'context.contentId',
    'aria-modal': 'true',
    '[attr.aria-labelledby]': 'context.titleId',
    '[attr.aria-describedby]': 'context.descriptionId',
    '[attr.data-state]': 'context.open() ? "open" : "closed"',
    '(keydown)': 'handleKeydown($event)',
  },
})
export class AspectDialogContent implements OnInit, OnDestroy {
  protected readonly context = inject(DIALOG_CONTEXT);
  private readonly el = injectElementRef();
  private readonly focusTrapStack = inject(FocusTrapStack);
  private readonly scrollLock = inject(ScrollLock);

  ngOnInit(): void {
    this.focusTrapStack.push(this.el.nativeElement);
    this.scrollLock.lock();

    const focusable = this.el.nativeElement.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    if (focusable.length > 0) {
      requestAnimationFrame(() => focusable[0].focus());
    }
  }

  ngOnDestroy(): void {
    this.focusTrapStack.pop(this.el.nativeElement);
    this.scrollLock.unlock();

    if (this.context.triggerElement) {
      this.context.triggerElement.focus();
      this.context.triggerElement = null;
    }
  }

  protected handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.stopPropagation();
      this.context.open.set(false);
      return;
    }

    if (event.key !== 'Tab') return;
    if (!this.focusTrapStack.isTop(this.el.nativeElement)) return;

    const focusable = Array.from(
      this.el.nativeElement.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    );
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
