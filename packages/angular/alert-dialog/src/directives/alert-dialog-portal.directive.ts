import {
  Directive,
  effect,
  inject,
  OnDestroy,
  TemplateRef,
  ViewContainerRef,
  EmbeddedViewRef,
  Renderer2,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ALERT_DIALOG_CONTEXT } from '../models/alert-dialog-context';

@Directive({
  selector: '[aspectAlertDialogPortal]',
  standalone: true,
})
export class AspectAlertDialogPortal implements OnDestroy {
  private readonly templateRef = inject(TemplateRef);
  private readonly vcr = inject(ViewContainerRef);
  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(Renderer2);
  private readonly context = inject(ALERT_DIALOG_CONTEXT);

  private viewRef: EmbeddedViewRef<unknown> | null = null;
  private portalHost: HTMLElement | null = null;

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
    this.renderer.setAttribute(this.portalHost!, 'data-aspect-alert-dialog-portal', '');
    this.document.body.appendChild(this.portalHost!);

    for (const node of this.viewRef.rootNodes) {
      this.portalHost!.appendChild(node);
    }
  }

  private detach(): void {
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
