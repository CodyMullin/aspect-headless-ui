import {
  Directive,
  effect,
  inject,
  OnInit,
  OnDestroy,
  Renderer2,
  TemplateRef,
  ViewContainerRef,
  EmbeddedViewRef,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { SELECT_CONTEXT } from '../models/select-context';
import { createOverlayPosition } from '@aspect-ui/angular/portal';

@Directive({
  selector: '[aspectSelectContent]',
  standalone: true,
})
export class AspectSelectContent implements OnDestroy {
  private readonly templateRef = inject(TemplateRef);
  private readonly vcr = inject(ViewContainerRef);
  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(Renderer2);
  protected readonly context = inject(SELECT_CONTEXT);

  private viewRef: EmbeddedViewRef<unknown> | null = null;
  private portalHost: HTMLElement | null = null;
  private positionCleanup: (() => void) | null = null;
  private typeaheadBuffer = '';
  private typeaheadTimeout: ReturnType<typeof setTimeout> | null = null;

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
    this.renderer.setAttribute(this.portalHost!, 'role', 'listbox');
    this.renderer.setAttribute(this.portalHost!, 'id', this.context.contentId);
    this.renderer.setAttribute(this.portalHost!, 'data-aspect-select-content', '');
    this.renderer.setAttribute(this.portalHost!, 'tabindex', '-1');

    this.document.body.appendChild(this.portalHost!);

    for (const node of this.viewRef.rootNodes) {
      this.portalHost!.appendChild(node);
    }

    if (this.context.triggerElement) {
      this.positionCleanup = createOverlayPosition(this.context.triggerElement, this.portalHost!, {
        placement: 'bottom-start',
        offset: 4,
      });
    }

    this.renderer.listen(this.portalHost!, 'keydown', (e: KeyboardEvent) =>
      this.handleKeydown(e)
    );

    // Focus the selected or first item
    requestAnimationFrame(() => {
      const items = this.context.getItems();
      const selected = items.find((i) => i.value === this.context.value());
      const target = selected ?? items[0];
      if (target) {
        this.context.activeValue.set(target.value);
        target.element.focus();
      }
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
    if (this.context.triggerElement) {
      this.context.triggerElement.focus();
    }
  }

  private handleKeydown(event: KeyboardEvent): void {
    const items = this.context.getItems().filter((i) => !i.disabled);
    if (items.length === 0) return;

    const activeIdx = items.findIndex(
      (i) => i.value === this.context.activeValue()
    );

    switch (event.key) {
      case 'ArrowDown': {
        event.preventDefault();
        const next = activeIdx + 1 < items.length ? activeIdx + 1 : 0;
        this.focusItem(items[next]);
        break;
      }
      case 'ArrowUp': {
        event.preventDefault();
        const prev = activeIdx - 1 >= 0 ? activeIdx - 1 : items.length - 1;
        this.focusItem(items[prev]);
        break;
      }
      case 'Home': {
        event.preventDefault();
        this.focusItem(items[0]);
        break;
      }
      case 'End': {
        event.preventDefault();
        this.focusItem(items[items.length - 1]);
        break;
      }
      case 'Enter':
      case ' ': {
        event.preventDefault();
        const active = this.context.activeValue();
        if (active) this.context.select(active);
        break;
      }
      case 'Escape': {
        event.preventDefault();
        this.context.open.set(false);
        break;
      }
      case 'Tab': {
        event.preventDefault();
        this.context.open.set(false);
        break;
      }
      default: {
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) {
          this.handleTypeahead(event.key, items);
        }
      }
    }
  }

  private handleTypeahead(char: string, items: { value: string; label: string; element: HTMLElement }[]): void {
    if (this.typeaheadTimeout) clearTimeout(this.typeaheadTimeout);
    this.typeaheadBuffer += char.toLowerCase();

    const match = items.find((i) =>
      i.label.toLowerCase().startsWith(this.typeaheadBuffer)
    );
    if (match) this.focusItem(match);

    this.typeaheadTimeout = setTimeout(() => {
      this.typeaheadBuffer = '';
    }, 500);
  }

  private focusItem(item: { value: string; element: HTMLElement }): void {
    this.context.activeValue.set(item.value);
    item.element.focus();
  }
}
