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
import { DialogRef, DIALOG_REF } from '../models/dialog-ref';
import { DialogConfig } from '../models/dialog-config';

export const DIALOG_DATA = new InjectionToken<unknown>('AspectDialogData');

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable]',
].join(', ');

interface OpenDialog {
  ref: DialogRef<any>;
  componentRef: ComponentRef<unknown>;
  container: HTMLElement;
  overlay: HTMLElement;
  previouslyFocused: HTMLElement | null;
  listeners: (() => void)[];
}

@Injectable({ providedIn: 'root' })
export class DialogService {
  private readonly appRef = inject(ApplicationRef);
  private readonly injector = inject(EnvironmentInjector);
  private readonly document = inject(DOCUMENT);
  private readonly focusTrapStack = inject(FocusTrapStack);
  private readonly scrollLock = inject(ScrollLock);

  private openDialogs: OpenDialog[] = [];

  open<C, D = unknown, R = unknown>(
    component: Type<C>,
    config: DialogConfig<D> = {}
  ): DialogRef<R> {
    const ref = new DialogRef<R>();
    const closeOnOverlay = config.closeOnOverlayClick ?? true;
    const closeOnEscape = config.closeOnEscape ?? true;

    // Emit beforeOpen
    ref.emitBeforeOpen();

    // Create overlay
    const overlay = this.document.createElement('div');
    overlay.setAttribute('data-aspect-dialog-service-overlay', '');
    Object.assign(overlay.style, {
      position: 'fixed', inset: '0',
      background: 'rgba(0,0,0,0.5)', zIndex: '100',
    });

    // Create container
    const container = this.document.createElement('div');
    container.setAttribute('data-aspect-dialog-service-content', '');
    container.setAttribute('role', 'dialog');
    container.setAttribute('aria-modal', 'true');
    Object.assign(container.style, {
      position: 'fixed', top: '50%', left: '50%',
      transform: 'translate(-50%,-50%)', zIndex: '101',
    });

    if (config.panelClass) {
      const classes = Array.isArray(config.panelClass) ? config.panelClass : [config.panelClass];
      container.classList.add(...classes);
    }

    // Create component with custom injector for DIALOG_DATA and DialogRef
    const dialogInjector = Injector.create({
      parent: this.injector,
      providers: [
        { provide: DIALOG_DATA, useValue: config.data },
        { provide: DIALOG_REF, useValue: ref },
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

    // Focus trap + scroll lock
    this.focusTrapStack.push(container);
    this.scrollLock.lock();

    const previouslyFocused = this.document.activeElement as HTMLElement;

    // Focus first focusable
    requestAnimationFrame(() => {
      const focusable = container.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      focusable?.focus();
      ref.emitAfterOpen();
    });

    // Collect event listeners for cleanup
    const listeners: (() => void)[] = [];

    // Overlay click
    if (closeOnOverlay) {
      const handler = () => ref.close();
      overlay.addEventListener('click', handler);
      listeners.push(() => overlay.removeEventListener('click', handler));
    }

    // Escape key
    const keyHandler = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && closeOnEscape) {
        event.stopPropagation();
        ref.close();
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

    const entry: OpenDialog = {
      ref, componentRef, container, overlay, previouslyFocused, listeners,
    };
    this.openDialogs.push(entry);

    // Wire close handler
    ref._onClose = () => this.teardown(entry);

    return ref;
  }

  private teardown(entry: OpenDialog): void {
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

  closeAll(): void {
    [...this.openDialogs].forEach((entry) => entry.ref.close());
  }
}
