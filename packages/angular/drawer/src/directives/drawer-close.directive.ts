import { Directive, inject } from '@angular/core';
import { DRAWER_CONTEXT } from '../models/drawer-context';

@Directive({
  selector: '[aspectDrawerClose]',
  standalone: true,
  host: {
    '(click)': 'close()',
  },
})
export class AspectDrawerClose {
  private readonly context = inject(DRAWER_CONTEXT);

  protected close(): void {
    this.context.open.set(false);
  }
}
