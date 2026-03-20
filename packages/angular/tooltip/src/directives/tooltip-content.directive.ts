import {
  Directive,
  effect,
  inject,
  OnDestroy,
  Renderer2,
  TemplateRef,
  ViewContainerRef,
  EmbeddedViewRef,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { TOOLTIP_CONTEXT } from '../models/tooltip-context';
import { createOverlayPosition } from '@aspect-ui/angular/portal';

@Directive({
  selector: '[aspectTooltipContent]',
  standalone: true,
})
export class AspectTooltipContent implements OnDestroy {
  private readonly templateRef = inject(TemplateRef);
  private readonly vcr = inject(ViewContainerRef);
  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(Renderer2);
  private readonly context = inject(TOOLTIP_CONTEXT);

  private viewRef: EmbeddedViewRef<unknown> | null = null;
  private portalHost: HTMLElement | null = null;
  private positionCleanup: (() => void) | null = null;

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
    this.renderer.setAttribute(this.portalHost!, 'role', 'tooltip');
    this.renderer.setAttribute(this.portalHost!, 'id', this.context.tooltipId);
    this.renderer.setAttribute(this.portalHost!, 'data-aspect-tooltip', '');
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

    // Keep tooltip open when hovering the tooltip itself
    this.renderer.listen(this.portalHost!, 'pointerenter', () => {
      this.context.open.set(true);
    });
    this.renderer.listen(this.portalHost!, 'pointerleave', () => {
      this.context.open.set(false);
    });
  }

  private detach(): void {
    this.positionCleanup?.();
    this.positionCleanup = null;
    if (this.viewRef) {
      this.viewRef.destroy();
      this.viewRef = null;
    }
    if (this.portalHost && this.portalHost.parentNode) {
      this.portalHost.parentNode.removeChild(this.portalHost);
      this.portalHost = null;
    }
  }
}
