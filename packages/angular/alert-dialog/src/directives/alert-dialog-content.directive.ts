import { Directive, inject, OnInit, OnDestroy } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { FocusTrapStack } from '@aspect-ui/angular/focus-trap';
import { ScrollLock } from '@aspect-ui/angular/portal';
import { ALERT_DIALOG_CONTEXT } from '../models/alert-dialog-context';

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
  selector: '[aspectAlertDialogContent]',
  standalone: true,
  host: {
    'role': 'alertdialog',
    '[attr.id]': 'context.contentId',
    'aria-modal': 'true',
    '[attr.aria-labelledby]': 'context.titleId',
    '[attr.aria-describedby]': 'context.descriptionId',
    '[attr.data-state]': 'context.open() ? "open" : "closed"',
    '(keydown)': 'handleKeydown($event)',
  },
})
export class AspectAlertDialogContent implements OnInit, OnDestroy {
  protected readonly context = inject(ALERT_DIALOG_CONTEXT);
  private readonly el = injectElementRef();
  private readonly focusTrapStack = inject(FocusTrapStack);
  private readonly scrollLock = inject(ScrollLock);

  ngOnInit(): void {
    this.focusTrapStack.push(this.el.nativeElement);
    this.scrollLock.lock();

    // Focus the cancel button (last focusable) by default for safety
    const focusable = this.el.nativeElement.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    if (focusable.length > 0) {
      // Prefer [aspectAlertDialogCancel] as the safe default
      const cancel = this.el.nativeElement.querySelector<HTMLElement>('[aspectAlertDialogCancel]');
      requestAnimationFrame(() => (cancel ?? focusable[0]).focus());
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
    // Escape does NOT close — user must pick an action
    if (event.key === 'Escape') {
      event.stopPropagation();
      event.preventDefault();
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
