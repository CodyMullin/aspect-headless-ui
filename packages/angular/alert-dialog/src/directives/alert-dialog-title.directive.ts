import { Directive, inject } from '@angular/core';
import { ALERT_DIALOG_CONTEXT } from '../models/alert-dialog-context';

@Directive({
  selector: '[aspectAlertDialogTitle]',
  standalone: true,
  host: {
    '[attr.id]': 'context.titleId',
  },
})
export class AspectAlertDialogTitle {
  protected readonly context = inject(ALERT_DIALOG_CONTEXT);
}
