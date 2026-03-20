import {
  Directive,
  effect,
  inject,
  OnDestroy,
  Renderer2,
  TemplateRef,
  ViewContainerRef,
  EmbeddedViewRef,
  DestroyRef,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { POPOVER_CONTEXT } from '../models/popover-context';
import { createOverlayPosition } from '@aspect-ui/angular/portal';

@Directive({
  selector: '[aspectPopoverContent]',
  standalone: true,
})
export class AspectPopoverContent implements OnDestroy {
  private readonly templateRef = inject(TemplateRef);
  private readonly vcr = inject(ViewContainerRef);
  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(Renderer2);
  private readonly context = inject(POPOVER_CONTEXT);
  private readonly destroyRef = inject(DestroyRef);

  private viewRef: EmbeddedViewRef<unknown> | null = null;
  private portalHost: HTMLElement | null = null;
  private positionCleanup: (() => void) | null = null;
  private outsideClickCleanup: (() => void) | null = null;

  constructor() {
    effect(() => {
      if (this.context.open()) {
        this.attach();
      } else {
        this.detach();
      }
    });
  }

  ngOnDestroy(): void {
    this.detach();
  }

  private attach(): void {
    if (this.viewRef) return;

    this.viewRef = this.vcr.createEmbeddedView(this.templateRef);
    this.portalHost = this.renderer.createElement('div');
    this.renderer.setAttribute(this.portalHost!, 'id', this.context.popoverId);
    this.renderer.setAttribute(this.portalHost!, 'role', 'dialog');
    this.renderer.setAttribute(this.portalHost!, 'data-aspect-popover', '');
    this.document.body.appendChild(this.portalHost!);

    for (const node of this.viewRef.rootNodes) {
      this.portalHost!.appendChild(node);
    }

    if (this.context.triggerElement) {
      this.positionCleanup = createOverlayPosition(this.context.triggerElement, this.portalHost!, {
        placement: this.context.placement(),
        offset: 8,
      });
    }

    // Focus first focusable element
    requestAnimationFrame(() => {
      const focusable = this.portalHost?.querySelector<HTMLElement>(
        'a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'
      );
      focusable?.focus();
    });

    // Close on outside click (delay to avoid closing from the trigger click)
    requestAnimationFrame(() => {
      const handler = (event: Event) => {
        const target = event.target as Node;
        if (
          this.portalHost && !this.portalHost.contains(target) &&
          this.context.triggerElement && !this.context.triggerElement.contains(target)
        ) {
          this.context.open.set(false);
        }
      };
      this.document.addEventListener('pointerdown', handler, true);
      this.outsideClickCleanup = () => this.document.removeEventListener('pointerdown', handler, true);
    });

    // Close on Escape
    this.renderer.listen(this.portalHost!, 'keydown', (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        this.context.open.set(false);
      }
    });
  }

  private detach(): void {
    this.positionCleanup?.();
    this.positionCleanup = null;
    this.outsideClickCleanup?.();
    this.outsideClickCleanup = null;
    if (this.viewRef) {
      this.viewRef.destroy();
      this.viewRef = null;
    }
    if (this.portalHost && this.portalHost.parentNode) {
      this.portalHost.parentNode.removeChild(this.portalHost);
      this.portalHost = null;
    }
    if (this.context.triggerElement) {
      this.context.triggerElement.focus();
    }
  }
}
