import {
  ApplicationRef,
  ComponentRef,
  createComponent,
  EnvironmentInjector,
  inject,
  Injectable,
  InjectionToken,
  Injector,
  Type,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { FocusTrapStack } from '@aspect-ui/angular/focus-trap';
import { ScrollLock } from '@aspect-ui/angular/portal';
import { AlertDialogRef, ALERT_DIALOG_REF } from '../models/alert-dialog-ref';
import { AlertDialogConfig } from '../models/alert-dialog-config';

export const ALERT_DIALOG_DATA = new InjectionToken<unknown>('AspectAlertDialogData');

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable]',
].join(', ');

interface OpenAlertDialog {
  ref: AlertDialogRef<any>;
  componentRef: ComponentRef<unknown>;
  container: HTMLElement;
  overlay: HTMLElement;
  previouslyFocused: HTMLElement | null;
  listeners: (() => void)[];
}

@Injectable({ providedIn: 'root' })
export class AlertDialogService {
  private readonly appRef = inject(ApplicationRef);
  private readonly injector = inject(EnvironmentInjector);
  private readonly document = inject(DOCUMENT);
  private readonly focusTrapStack = inject(FocusTrapStack);
  private readonly scrollLock = inject(ScrollLock);

  private openDialogs: OpenAlertDialog[] = [];

  open<C, D = unknown, R = unknown>(
    component: Type<C>,
    config: AlertDialogConfig<D> = {}
  ): AlertDialogRef<R> {
    const ref = new AlertDialogRef<R>();

    ref.emitBeforeOpen();

    // Create overlay — no click-to-close
    const overlay = this.document.createElement('div');
    overlay.setAttribute('data-aspect-alert-dialog-service-overlay', '');
    Object.assign(overlay.style, {
      position: 'fixed', inset: '0',
      background: 'rgba(0,0,0,0.5)', zIndex: '100',
    });

    // Create container
    const container = this.document.createElement('div');
    container.setAttribute('data-aspect-alert-dialog-service-content', '');
    container.setAttribute('role', 'alertdialog');
    container.setAttribute('aria-modal', 'true');
    Object.assign(container.style, {
      position: 'fixed', top: '50%', left: '50%',
      transform: 'translate(-50%,-50%)', zIndex: '101',
    });

    if (config.panelClass) {
      const classes = Array.isArray(config.panelClass) ? config.panelClass : [config.panelClass];
      container.classList.add(...classes);
    }

    const dialogInjector = Injector.create({
      parent: this.injector,
      providers: [
        { provide: ALERT_DIALOG_DATA, useValue: config.data },
        { provide: ALERT_DIALOG_REF, useValue: ref },
      ],
    });

    const componentRef = createComponent(component, {
      environmentInjector: this.injector,
      elementInjector: dialogInjector,
    });

    this.appRef.attachView(componentRef.hostView);
    container.appendChild(componentRef.location.nativeElement);

    this.document.body.appendChild(overlay);
    this.document.body.appendChild(container);

    this.focusTrapStack.push(container);
    this.scrollLock.lock();

    const previouslyFocused = this.document.activeElement as HTMLElement;

    requestAnimationFrame(() => {
      const focusable = container.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      focusable?.focus();
      ref.emitAfterOpen();
    });

    const listeners: (() => void)[] = [];

    // Escape blocked — user must pick action or cancel
    const keyHandler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
      }
      // Focus trap
      if (event.key === 'Tab' && this.focusTrapStack.isTop(container)) {
        const focusable = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
        if (focusable.length === 0) { event.preventDefault(); return; }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && this.document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && this.document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    container.addEventListener('keydown', keyHandler);
    listeners.push(() => container.removeEventListener('keydown', keyHandler));

    const entry: OpenAlertDialog = {
      ref, componentRef, container, overlay, previouslyFocused, listeners,
    };
    this.openDialogs.push(entry);

    ref._onClose = () => this.teardown(entry);

    return ref;
  }

  private teardown(entry: OpenAlertDialog): void {
    const idx = this.openDialogs.indexOf(entry);
    if (idx === -1) return;
    this.openDialogs.splice(idx, 1);

    entry.listeners.forEach((fn) => fn());
    this.focusTrapStack.pop(entry.container);
    this.scrollLock.unlock();

    this.appRef.detachView(entry.componentRef.hostView);
    entry.componentRef.destroy();
    entry.overlay.remove();
    entry.container.remove();

    if (entry.previouslyFocused && typeof entry.previouslyFocused.focus === 'function') {
      entry.previouslyFocused.focus();
    }

    entry.ref.emitAfterClose();
  }
}
