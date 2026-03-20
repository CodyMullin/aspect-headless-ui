import { Directive, inject } from '@angular/core';
import { DRAWER_CONTEXT } from '../models/drawer-context';

@Directive({
  selector: '[aspectDrawerTitle]',
  standalone: true,
  host: {
    '[attr.id]': 'context.titleId',
  },
})
export class AspectDrawerTitle {
  protected readonly context = inject(DRAWER_CONTEXT);
}
