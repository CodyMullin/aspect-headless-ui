import { Directive, inject } from '@angular/core';
import { DIALOG_CONTEXT } from '../models/dialog-context';

@Directive({
  selector: '[aspectDialogDescription]',
  standalone: true,
  host: {
    '[attr.id]': 'context.descriptionId',
  },
})
export class AspectDialogDescription {
  protected readonly context = inject(DIALOG_CONTEXT);
}
