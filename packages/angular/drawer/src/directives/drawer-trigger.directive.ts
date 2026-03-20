import { Directive, inject } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { DRAWER_CONTEXT } from '../models/drawer-context';

@Directive({
  selector: '[aspectDrawerTrigger]',
  standalone: true,
  host: {
    '[attr.aria-haspopup]': '"dialog"',
    '[attr.aria-expanded]': 'context.open()',
    '[attr.aria-controls]': 'context.open() ? context.contentId : null',
    '(click)': 'openDrawer()',
  },
})
export class AspectDrawerTrigger {
  protected readonly context = inject(DRAWER_CONTEXT);
  private readonly el = injectElementRef();

  protected openDrawer(): void {
    this.context.triggerElement = this.el.nativeElement;
    this.context.open.set(true);
  }
}
