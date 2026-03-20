import { computed, Directive, inject, input, OnInit, OnDestroy, output } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { uniqueId } from '@aspect-ui/angular/utils';
import { MENU_CONTEXT } from '../models/menu-context';

@Directive({
  selector: '[aspectMenuItem]',
  standalone: true,
  host: {
    'role': 'menuitem',
    '[attr.tabindex]': 'isActive() ? "0" : "-1"',
    '[attr.data-active]': 'isActive() ? "" : null',
    '[attr.data-disabled]': 'disabled() ? "" : null',
    '[attr.aria-disabled]': 'disabled() || null',
    '(click)': 'onSelect()',
    '(keydown.enter)': '$event.preventDefault(); $event.stopPropagation(); el.nativeElement.click()',
    '(keydown.space)': '$event.preventDefault(); $event.stopPropagation(); el.nativeElement.click()',
    '(pointerenter)': 'activate()',
  },
})
export class AspectMenuItem implements OnInit, OnDestroy {
  private readonly el = injectElementRef();
  private readonly context = inject(MENU_CONTEXT);

  readonly disabled = input(false);
  readonly itemId = uniqueId('aspect-menu-item');

  protected readonly isActive = computed(() => this.context.activeId() === this.itemId);

  ngOnInit(): void {
    this.context.registerItem({
      id: this.itemId,
      element: this.el.nativeElement,
      disabled: this.disabled(),
    });
  }

  ngOnDestroy(): void {
    this.context.unregisterItem(this.itemId);
  }

  protected activate(): void {
    if (this.disabled()) return;
    this.context.activeId.set(this.itemId);
    this.el.nativeElement.focus();
  }

  protected onSelect(): void {
    if (this.disabled()) return;
    // Defer close so consumer (click) handlers fire before the view is destroyed
    Promise.resolve().then(() => this.context.close());
  }
}
