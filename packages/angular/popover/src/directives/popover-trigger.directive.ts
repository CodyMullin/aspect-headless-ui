import { Directive, inject } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { POPOVER_CONTEXT } from '../models/popover-context';

@Directive({
  selector: '[aspectPopoverTrigger]',
  standalone: true,
  host: {
    '[attr.aria-haspopup]': '"dialog"',
    '[attr.aria-expanded]': 'context.open()',
    '[attr.aria-controls]': 'context.open() ? context.popoverId : null',
    '(click)': 'toggle()',
  },
})
export class AspectPopoverTrigger {
  protected readonly context = inject(POPOVER_CONTEXT);
  private readonly el = injectElementRef();

  protected toggle(): void {
    this.context.triggerElement = this.el.nativeElement;
    this.context.open.update((v) => !v);
  }
}
