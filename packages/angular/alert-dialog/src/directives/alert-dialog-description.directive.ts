import { Directive, inject } from '@angular/core';
import { ALERT_DIALOG_CONTEXT } from '../models/alert-dialog-context';

@Directive({
  selector: '[aspectAlertDialogDescription]',
  standalone: true,
  host: {
    '[attr.id]': 'context.descriptionId',
  },
})
export class AspectAlertDialogDescription {
  protected readonly context = inject(ALERT_DIALOG_CONTEXT);
}
