import { Directive, inject } from '@angular/core';
import { DIALOG_CONTEXT } from '../models/dialog-context';

@Directive({
  selector: '[aspectDialogTitle]',
  standalone: true,
  host: {
    '[attr.id]': 'context.titleId',
  },
})
export class AspectDialogTitle {
  protected readonly context = inject(DIALOG_CONTEXT);
}
