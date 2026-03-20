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
import { DrawerRef, DRAWER_REF } from '../models/drawer-ref';
import { DrawerConfig } from '../models/drawer-config';
import { DrawerSide } from '../models/drawer-context';

export const DRAWER_DATA = new InjectionToken<unknown>('AspectDrawerData');

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable]',
].join(', ');

interface OpenDrawer {
  ref: DrawerRef<any>;
  componentRef: ComponentRef<unknown>;
  container: HTMLElement;
  overlay: HTMLElement;
  previouslyFocused: HTMLElement | null;
  listeners: (() => void)[];
}

function getContainerStyles(side: DrawerSide): Record<string, string> {
  const base: Record<string, string> = {
    position: 'fixed',
    zIndex: '101',
    overflow: 'auto',
    background: '#fff',
  };

  switch (side) {
    case 'left':
      return { ...base, top: '0', left: '0', bottom: '0' };
    case 'right':
      return { ...base, top: '0', right: '0', bottom: '0' };
    case 'top':
      return { ...base, top: '0', left: '0', right: '0' };
    case 'bottom':
      return { ...base, bottom: '0', left: '0', right: '0' };
  }
}

@Injectable({ providedIn: 'root' })
export class DrawerService {
  private readonly appRef = inject(ApplicationRef);
  private readonly injector = inject(EnvironmentInjector);
  private readonly document = inject(DOCUMENT);
  private readonly focusTrapStack = inject(FocusTrapStack);
  private readonly scrollLock = inject(ScrollLock);

  private openDrawers: OpenDrawer[] = [];

  open<C, D = unknown, R = unknown>(
    component: Type<C>,
    config: DrawerConfig<D> = {}
  ): DrawerRef<R> {
    const ref = new DrawerRef<R>();
    const side = config.side ?? 'right';
    const closeOnOverlay = config.closeOnOverlayClick ?? true;
    const closeOnEscape = config.closeOnEscape ?? true;

    ref.emitBeforeOpen();

    // Create overlay
    const overlay = this.document.createElement('div');
    overlay.setAttribute('data-aspect-drawer-service-overlay', '');
    Object.assign(overlay.style, {
      position: 'fixed', inset: '0',
      background: 'rgba(0,0,0,0.5)', zIndex: '100',
    });

    // Create container
    const container = this.document.createElement('div');
    container.setAttribute('data-aspect-drawer-service-content', '');
    container.setAttribute('data-side', side);
    container.setAttribute('role', 'dialog');
    container.setAttribute('aria-modal', 'true');
    Object.assign(container.style, getContainerStyles(side));

    if (config.panelClass) {
      const classes = Array.isArray(config.panelClass) ? config.panelClass : [config.panelClass];
      container.classList.add(...classes);
    }

    // Create component with custom injector
    const drawerInjector = Injector.create({
      parent: this.injector,
      providers: [
        { provide: DRAWER_DATA, useValue: config.data },
        { provide: DRAWER_REF, useValue: ref },
      ],
    });

    const componentRef = createComponent(component, {
      environmentInjector: this.injector,
      elementInjector: drawerInjector,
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

    // Event listeners
    const listeners: (() => void)[] = [];

    if (closeOnOverlay) {
      const handler = () => ref.close();
      overlay.addEventListener('click', handler);
      listeners.push(() => overlay.removeEventListener('click', handler));
    }

    const keyHandler = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && closeOnEscape) {
        event.stopPropagation();
        ref.close();
      }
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

    const entry: OpenDrawer = {
      ref, componentRef, container, overlay, previouslyFocused, listeners,
    };
    this.openDrawers.push(entry);

    ref._onClose = () => this.teardown(entry);

    return ref;
  }

  private teardown(entry: OpenDrawer): void {
    const idx = this.openDrawers.indexOf(entry);
    if (idx === -1) return;
    this.openDrawers.splice(idx, 1);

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
    [...this.openDrawers].forEach((entry) => entry.ref.close());
  }
}
