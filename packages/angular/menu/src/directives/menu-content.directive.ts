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
import { MENU_CONTEXT } from '../models/menu-context';
import { createOverlayPosition } from '@aspect-ui/angular/portal';

@Directive({
  selector: '[aspectMenuContent]',
  standalone: true,
})
export class AspectMenuContent implements OnDestroy {
  private readonly templateRef = inject(TemplateRef);
  private readonly vcr = inject(ViewContainerRef);
  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(Renderer2);
  private readonly context = inject(MENU_CONTEXT);
  private readonly destroyRef = inject(DestroyRef);

  private viewRef: EmbeddedViewRef<unknown> | null = null;
  private portalHost: HTMLElement | null = null;
  private positionCleanup: (() => void) | null = null;
  private outsideClickCleanup: (() => void) | null = null;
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
    this.renderer.setAttribute(this.portalHost!, 'role', 'menu');
    this.renderer.setAttribute(this.portalHost!, 'id', this.context.menuId);
    this.renderer.setAttribute(this.portalHost!, 'tabindex', '-1');
    this.renderer.setAttribute(this.portalHost!, 'data-aspect-menu', '');
    this.document.body.appendChild(this.portalHost!);

    for (const node of this.viewRef.rootNodes) {
      this.portalHost!.appendChild(node);
    }

    if (this.context.triggerElement) {
      this.positionCleanup = createOverlayPosition(this.context.triggerElement, this.portalHost!, {
        placement: this.context.placement(),
        offset: 4,
      });
    }

    // Focus first item — use double rAF to ensure items have registered via ngOnInit
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const items = this.context.getItems().filter((i) => !i.disabled);
        if (items.length > 0) {
          this.context.activeId.set(items[0].id);
          items[0].element.focus();
        }
      });
    });

    // Outside click
    requestAnimationFrame(() => {
      const handler = (event: Event) => {
        const target = event.target as Node;
        if (
          this.portalHost && !this.portalHost.contains(target) &&
          this.context.triggerElement && !this.context.triggerElement.contains(target)
        ) {
          this.context.close();
        }
      };
      this.document.addEventListener('pointerdown', handler, true);
      this.outsideClickCleanup = () => this.document.removeEventListener('pointerdown', handler, true);
    });

    // Keyboard navigation
    this.renderer.listen(this.portalHost!, 'keydown', (e: KeyboardEvent) => this.handleKeydown(e));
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

  private handleKeydown(event: KeyboardEvent): void {
    const items = this.context.getItems().filter((i) => !i.disabled);
    if (items.length === 0) return;

    const activeIdx = items.findIndex((i) => i.id === this.context.activeId());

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
      case 'Escape': {
        event.preventDefault();
        this.context.close();
        break;
      }
      case 'Tab': {
        event.preventDefault();
        this.context.close();
        break;
      }
      default: {
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) {
          this.handleTypeahead(event.key, items);
        }
      }
    }
  }

  private handleTypeahead(char: string, items: { id: string; element: HTMLElement }[]): void {
    if (this.typeaheadTimeout) clearTimeout(this.typeaheadTimeout);
    this.typeaheadBuffer += char.toLowerCase();

    const match = items.find((i) =>
      (i.element.textContent?.trim() ?? '').toLowerCase().startsWith(this.typeaheadBuffer)
    );
    if (match) this.focusItem(match);

    this.typeaheadTimeout = setTimeout(() => { this.typeaheadBuffer = ''; }, 500);
  }

  private focusItem(item: { id: string; element: HTMLElement }): void {
    this.context.activeId.set(item.id);
    item.element.focus();
  }
}
