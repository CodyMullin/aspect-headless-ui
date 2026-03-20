import { Directive, inject } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { MENU_CONTEXT } from '../models/menu-context';

@Directive({
  selector: '[aspectMenuTrigger]',
  standalone: true,
  host: {
    'aria-haspopup': 'menu',
    '[attr.aria-expanded]': 'context.open()',
    '[attr.aria-controls]': 'context.open() ? context.menuId : null',
    '(click)': 'toggle()',
    '(keydown)': 'onKeydown($event)',
  },
})
export class AspectMenuTrigger {
  protected readonly context = inject(MENU_CONTEXT);
  private readonly el = injectElementRef();

  protected toggle(): void {
    this.context.triggerElement = this.el.nativeElement;
    this.context.open.update((v) => !v);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.context.triggerElement = this.el.nativeElement;
      this.context.open.set(true);
    }
  }
}
