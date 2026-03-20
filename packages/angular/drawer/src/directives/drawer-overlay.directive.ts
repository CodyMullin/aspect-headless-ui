import { Directive, inject } from '@angular/core';
import { DRAWER_CONTEXT } from '../models/drawer-context';

@Directive({
  selector: '[aspectDrawerOverlay]',
  standalone: true,
  host: {
    '[attr.data-state]': 'context.open() ? "open" : "closed"',
    '(click)': 'close()',
  },
})
export class AspectDrawerOverlay {
  protected readonly context = inject(DRAWER_CONTEXT);

  protected close(): void {
    this.context.open.set(false);
  }
}
