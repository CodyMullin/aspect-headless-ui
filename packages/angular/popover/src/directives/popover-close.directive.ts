import { Directive, inject } from '@angular/core';
import { POPOVER_CONTEXT } from '../models/popover-context';

@Directive({
  selector: '[aspectPopoverClose]',
  standalone: true,
  host: {
    '(click)': 'close()',
  },
})
export class AspectPopoverClose {
  private readonly context = inject(POPOVER_CONTEXT);

  protected close(): void {
    this.context.open.set(false);
  }
}
