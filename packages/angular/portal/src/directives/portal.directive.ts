import {
  Directive,
  inject,
  OnDestroy,
  OnInit,
  TemplateRef,
  ViewContainerRef,
  EmbeddedViewRef,
  Renderer2,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Directive({
  selector: '[aspectPortal]',
  standalone: true,
})
export class AspectPortal implements OnInit, OnDestroy {
  private readonly templateRef = inject(TemplateRef);
  private readonly vcr = inject(ViewContainerRef);
  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(Renderer2);

  private viewRef: EmbeddedViewRef<unknown> | null = null;
  private portalHost: HTMLElement | null = null;

  ngOnInit(): void {
    this.viewRef = this.vcr.createEmbeddedView(this.templateRef);
    this.portalHost = this.renderer.createElement('div');
    this.renderer.setAttribute(this.portalHost!, 'data-aspect-portal', '');
    this.document.body.appendChild(this.portalHost!);

    for (const node of this.viewRef.rootNodes) {
      this.portalHost!.appendChild(node);
    }
  }

  ngOnDestroy(): void {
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
