import { Directive, inject } from '@angular/core';
import { DRAWER_CONTEXT } from '../models/drawer-context';

@Directive({
  selector: '[aspectDrawerDescription]',
  standalone: true,
  host: {
    '[attr.id]': 'context.descriptionId',
  },
})
export class AspectDrawerDescription {
  protected readonly context = inject(DRAWER_CONTEXT);
}
