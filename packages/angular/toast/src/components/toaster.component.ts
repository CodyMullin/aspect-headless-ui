import {
  Component,
  ContentChild,
  DestroyRef,
  ElementRef,
  Injector,
  OnInit,
  Renderer2,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { injectPlatform } from '@aspect-ui/angular/internal';
import { Toast, ToastPosition, TOAST_ID } from '../models/toast-config';
import { ToastService } from '../services/toast.service';
import { AspectToastTemplate } from '../directives/toast-template.directive';

const GAP = 14;
const STACK_OFFSET = 8;
const EXIT_DURATION = 400;
const TRANSITION = `transform ${EXIT_DURATION}ms cubic-bezier(0.21, 1.02, 0.73, 1), opacity ${EXIT_DURATION}ms ease, height ${EXIT_DURATION}ms ease`;

@Component({
  selector: 'aspect-toaster',
  standalone: true,
  template: `<ng-content />`,
  styles: `:host { display: none; }`,
})
export class AspectToaster implements OnInit {
  readonly position = input<ToastPosition>('bottom-right');
  readonly visibleToasts = input(3);
  readonly duration = input(4000);
  readonly expand = input(false);
  readonly offset = input(32);

  @ContentChild(AspectToastTemplate) customTemplate?: AspectToastTemplate;

  private readonly toastService = inject(ToastService);
  private readonly renderer = inject(Renderer2);
  private readonly document = inject(DOCUMENT);
  private readonly platform = injectPlatform();
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);
  private readonly vcr = inject(ViewContainerRef);

  private portalHost: HTMLOListElement | null = null;
  private toastElements = new Map<string, HTMLLIElement>();
  private timers = new Map<string, { timeout: ReturnType<typeof setTimeout>; remaining: number; startedAt: number }>();
  private expanded = signal(false);
  private readonly isBottom = computed(() => this.position().startsWith('bottom'));

  ngOnInit(): void {
    if (!this.platform.isBrowser) return;

    this.toastService._setDefaultDuration(this.duration());
    this.createPortalHost();

    effect(
      () => {
        const toasts = this.toastService.toasts();
        this.syncDom(toasts);
      },
      { injector: this.injector },
    );

    this.destroyRef.onDestroy(() => {
      this.timers.forEach((t) => clearTimeout(t.timeout));
      this.timers.clear();
      if (this.portalHost?.parentNode) {
        this.portalHost.parentNode.removeChild(this.portalHost);
      }
    });
  }

  private createPortalHost(): void {
    this.portalHost = this.renderer.createElement('ol') as HTMLOListElement;
    this.renderer.setAttribute(this.portalHost, 'data-aspect-toaster', '');
    this.renderer.setAttribute(this.portalHost, 'role', 'region');
    this.renderer.setAttribute(this.portalHost, 'aria-label', 'Notifications');
    this.renderer.setAttribute(this.portalHost, 'tabindex', '-1');
    this.renderer.setStyle(this.portalHost, 'position', 'fixed');
    this.renderer.setStyle(this.portalHost, 'z-index', '9999');
    this.renderer.setStyle(this.portalHost, 'pointer-events', 'none');
    this.renderer.setStyle(this.portalHost, 'padding', '0');
    this.renderer.setStyle(this.portalHost, 'margin', '0');
    this.renderer.setStyle(this.portalHost, 'list-style', 'none');
    this.renderer.setStyle(this.portalHost, 'display', 'flex');
    this.renderer.setStyle(this.portalHost, 'flex-direction', 'column');
    this.updatePortalPosition();

    this.renderer.listen(this.portalHost, 'pointerenter', () => {
      this.expanded.set(true);
      this.pauseAllTimers();
    });
    this.renderer.listen(this.portalHost, 'pointerleave', () => {
      this.expanded.set(false);
      this.resumeAllTimers();
    });

    this.document.body.appendChild(this.portalHost);

    // React to position/offset changes
    effect(
      () => {
        this.position();
        this.offset();
        this.updatePortalPosition();
      },
      { injector: this.injector },
    );

    // React to expand state changes to update stacking
    effect(
      () => {
        this.expanded();
        this.expand();
        this.updateStackStyles();
      },
      { injector: this.injector },
    );
  }

  private updatePortalPosition(): void {
    if (!this.portalHost) return;
    const pos = this.position();
    const off = this.offset();

    this.renderer.setAttribute(this.portalHost, 'data-position', pos);

    // Reset all positioning
    for (const side of ['top', 'bottom', 'left', 'right'] as const) {
      this.renderer.removeStyle(this.portalHost, side);
    }
    this.renderer.removeStyle(this.portalHost, 'align-items');
    this.renderer.removeStyle(this.portalHost, 'transform');

    if (pos.includes('top')) {
      this.renderer.setStyle(this.portalHost, 'top', `${off}px`);
    } else {
      this.renderer.setStyle(this.portalHost, 'bottom', `${off}px`);
    }

    if (pos.includes('left')) {
      this.renderer.setStyle(this.portalHost, 'left', `${off}px`);
      this.renderer.setStyle(this.portalHost, 'align-items', 'flex-start');
    } else if (pos.includes('right')) {
      this.renderer.setStyle(this.portalHost, 'right', `${off}px`);
      this.renderer.setStyle(this.portalHost, 'align-items', 'flex-end');
    } else {
      this.renderer.setStyle(this.portalHost, 'left', '50%');
      this.renderer.setStyle(this.portalHost, 'transform', 'translateX(-50%)');
      this.renderer.setStyle(this.portalHost, 'align-items', 'center');
    }
  }

  private syncDom(toasts: Toast[]): void {
    if (!this.portalHost) return;

    const currentIds = new Set(toasts.map((t) => t.id));

    // Remove DOM elements for toasts no longer in the list
    for (const [id, el] of this.toastElements) {
      if (!currentIds.has(id)) {
        if (el.parentNode) el.parentNode.removeChild(el);
        this.toastElements.delete(id);
        this.clearTimer(id);
      }
    }

    // Add/update toast elements
    for (const toast of toasts) {
      if (!this.toastElements.has(toast.id)) {
        this.createToastElement(toast);
      } else {
        this.updateToastElement(toast);
      }
    }

    // Reorder DOM to match signal order (newest first)
    for (const toast of [...toasts].reverse()) {
      const el = this.toastElements.get(toast.id);
      if (el && this.portalHost.firstChild !== el) {
        this.portalHost.insertBefore(el, this.portalHost.firstChild);
      }
    }

    this.updateStackStyles();
  }

  private createToastElement(toast: Toast): void {
    const li = this.renderer.createElement('li') as HTMLLIElement;
    this.renderer.setAttribute(li, 'data-aspect-toast', '');
    this.renderer.setAttribute(li, 'data-type', toast.type);
    this.renderer.setAttribute(li, 'data-state', 'open');
    this.renderer.setStyle(li, 'position', 'absolute');
    this.renderer.setStyle(li, 'pointer-events', 'auto');
    this.renderer.setStyle(li, 'transition', TRANSITION);
    this.renderer.setStyle(li, 'box-sizing', 'border-box');

    if (this.isBottom()) {
      this.renderer.setStyle(li, 'bottom', '0');
    } else {
      this.renderer.setStyle(li, 'top', '0');
    }

    // Render content into the li
    this.renderToastContent(li, toast);

    this.portalHost!.appendChild(li);
    this.toastElements.set(toast.id, li);

    // Entry animation: start offscreen
    const entryTranslate = this.isBottom() ? 'translateY(100%)' : 'translateY(-100%)';
    this.renderer.setStyle(li, 'transform', entryTranslate);
    this.renderer.setStyle(li, 'opacity', '0');

    // Measure height after render, then animate in
    requestAnimationFrame(() => {
      const height = li.offsetHeight;
      this.toastService.toasts.update((ts) =>
        ts.map((t) => (t.id === toast.id ? { ...t, height } : t)),
      );
      // Animate to stacked position on next frame
      requestAnimationFrame(() => {
        this.renderer.removeStyle(li, 'opacity');
        this.updateStackStyles();
      });
    });

    // Start auto-dismiss timer
    if (toast.duration > 0 && toast.type !== 'loading') {
      this.startTimer(toast.id, toast.duration);
    }
  }

  private renderToastContent(li: HTMLLIElement, toast: Toast): void {
    if (this.customTemplate) {
      const injector = Injector.create({
        providers: [{ provide: TOAST_ID, useValue: toast.id }],
        parent: this.injector,
      });
      const viewRef = this.vcr.createEmbeddedView(
        this.customTemplate.templateRef,
        { $implicit: toast },
        { injector },
      );
      for (const node of viewRef.rootNodes) {
        li.appendChild(node);
      }
    } else {
      this.renderDefaultContent(li, toast);
    }
  }

  private renderDefaultContent(li: HTMLLIElement, toast: Toast): void {
    const wrapper = this.renderer.createElement('div');
    this.renderer.setStyle(wrapper, 'display', 'flex');
    this.renderer.setStyle(wrapper, 'align-items', 'center');
    this.renderer.setStyle(wrapper, 'gap', '8px');

    const textWrapper = this.renderer.createElement('div');
    this.renderer.setStyle(textWrapper, 'flex', '1');
    this.renderer.setStyle(textWrapper, 'min-width', '0');

    const msg = this.renderer.createElement('div');
    this.renderer.setAttribute(msg, 'data-message', '');
    const msgText = this.renderer.createText(toast.message);
    this.renderer.appendChild(msg, msgText);
    this.renderer.appendChild(textWrapper, msg);

    if (toast.description) {
      const desc = this.renderer.createElement('div');
      this.renderer.setAttribute(desc, 'data-description', '');
      this.renderer.setStyle(desc, 'opacity', '0.7');
      this.renderer.setStyle(desc, 'font-size', '0.875em');
      this.renderer.setStyle(desc, 'margin-top', '2px');
      const descText = this.renderer.createText(toast.description);
      this.renderer.appendChild(desc, descText);
      this.renderer.appendChild(textWrapper, desc);
    }

    this.renderer.appendChild(wrapper, textWrapper);

    if (toast.dismissible) {
      const btn = this.renderer.createElement('button');
      this.renderer.setAttribute(btn, 'aria-label', 'Dismiss');
      this.renderer.setAttribute(btn, 'data-close', '');
      this.renderer.setStyle(btn, 'background', 'none');
      this.renderer.setStyle(btn, 'border', 'none');
      this.renderer.setStyle(btn, 'cursor', 'pointer');
      this.renderer.setStyle(btn, 'padding', '0 2px');
      this.renderer.setStyle(btn, 'font-size', '1.1em');
      this.renderer.setStyle(btn, 'line-height', '1');
      this.renderer.setStyle(btn, 'opacity', '0.5');
      this.renderer.setStyle(btn, 'flex-shrink', '0');
      const btnText = this.renderer.createText('\u00d7');
      this.renderer.appendChild(btn, btnText);
      this.renderer.listen(btn, 'click', () => this.toastService.dismiss(toast.id));
      this.renderer.appendChild(wrapper, btn);
    }

    this.renderer.appendChild(li, wrapper);
  }

  private updateToastElement(toast: Toast): void {
    const li = this.toastElements.get(toast.id);
    if (!li) return;

    this.renderer.setAttribute(li, 'data-type', toast.type);
    this.renderer.setAttribute(li, 'data-state', toast.removing ? 'closed' : 'open');

    if (toast.removing) {
      const exitTranslate = this.isBottom() ? 'translateY(calc(100% + 20px))' : 'translateY(calc(-100% - 20px))';
      this.renderer.setStyle(li, 'transform', exitTranslate);
      this.renderer.setStyle(li, 'opacity', '0');
      this.clearTimer(toast.id);
    }
  }

  private updateStackStyles(): void {
    if (!this.portalHost) return;
    const toasts = this.toastService.toasts();
    const isExpanded = this.expanded() || this.expand();
    const visible = this.visibleToasts();
    const bottom = this.isBottom();
    const frontHeight = toasts.length > 0 ? toasts[0].height : 0;

    // Update portal host height for pointer events
    if (isExpanded) {
      let totalHeight = 0;
      for (let i = 0; i < toasts.length; i++) {
        totalHeight += toasts[i].height + (i > 0 ? GAP : 0);
      }
      this.renderer.setStyle(this.portalHost, 'height', `${totalHeight}px`);
    } else {
      const stackPeek = Math.min(toasts.length, visible) * STACK_OFFSET;
      this.renderer.setStyle(this.portalHost, 'height', `${frontHeight + stackPeek}px`);
    }

    // Set width from front toast for stable stacking
    if (toasts.length > 0) {
      const frontEl = this.toastElements.get(toasts[0].id);
      if (frontEl) {
        this.renderer.setStyle(this.portalHost, 'width', `${frontEl.offsetWidth}px`);
      }
    }

    for (let i = 0; i < toasts.length; i++) {
      const toast = toasts[i];
      if (toast.removing) continue;

      const li = this.toastElements.get(toast.id);
      if (!li) continue;

      this.renderer.setAttribute(li, 'data-index', String(i));

      if (i === 0) {
        this.renderer.setAttribute(li, 'data-front', '');
      } else {
        this.renderer.removeAttribute(li, 'data-front');
      }

      if (isExpanded) {
        this.renderer.setAttribute(li, 'data-expanded', '');
      } else {
        this.renderer.removeAttribute(li, 'data-expanded');
      }

      const zIndex = toasts.length - i;

      if (isExpanded) {
        // Expanded: each toast at its natural height, offset by sum of preceding heights + gaps
        let yOffset = 0;
        for (let j = 0; j < i; j++) {
          yOffset += toasts[j].height + GAP;
        }
        const y = bottom ? -yOffset : yOffset;

        this.renderer.setStyle(li, 'transform', `translateY(${y}px) scale(1)`);
        this.renderer.setStyle(li, 'opacity', '1');
        this.renderer.setStyle(li, 'height', 'auto');
        this.renderer.setStyle(li, 'z-index', String(zIndex));
      } else {
        // Stacked: peek offset with scale
        const y = bottom ? -(i * STACK_OFFSET) : i * STACK_OFFSET;
        const scale = 1 - 0.05 * i;
        const opacity = i < visible ? 1 : 0;

        this.renderer.setStyle(li, 'transform', `translateY(${y}px) scale(${scale})`);
        this.renderer.setStyle(li, 'opacity', String(opacity));
        this.renderer.setStyle(li, 'z-index', String(zIndex));

        // Uniform height when stacked (use front toast height)
        if (i > 0 && frontHeight > 0) {
          this.renderer.setStyle(li, 'height', `${frontHeight}px`);
          this.renderer.setStyle(li, 'overflow', 'hidden');
        } else {
          this.renderer.setStyle(li, 'height', 'auto');
          this.renderer.removeStyle(li, 'overflow');
        }
      }
    }
  }

  // --- Timer management ---

  private startTimer(id: string, duration: number): void {
    this.clearTimer(id);
    const timeout = setTimeout(() => {
      this.timers.delete(id);
      this.toastService.dismiss(id);
    }, duration);
    this.timers.set(id, { timeout, remaining: duration, startedAt: Date.now() });
  }

  private clearTimer(id: string): void {
    const timer = this.timers.get(id);
    if (timer) {
      clearTimeout(timer.timeout);
      this.timers.delete(id);
    }
  }

  private pauseAllTimers(): void {
    for (const [id, timer] of this.timers) {
      clearTimeout(timer.timeout);
      const elapsed = Date.now() - timer.startedAt;
      timer.remaining = Math.max(0, timer.remaining - elapsed);
    }
  }

  private resumeAllTimers(): void {
    for (const [id, timer] of this.timers) {
      if (timer.remaining <= 0) {
        this.timers.delete(id);
        this.toastService.dismiss(id);
        continue;
      }
      timer.startedAt = Date.now();
      timer.timeout = setTimeout(() => {
        this.timers.delete(id);
        this.toastService.dismiss(id);
      }, timer.remaining);
    }
  }
}
