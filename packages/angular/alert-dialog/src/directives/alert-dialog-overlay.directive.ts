import { Directive, inject } from '@angular/core';
import { ALERT_DIALOG_CONTEXT } from '../models/alert-dialog-context';

@Directive({
  selector: '[aspectAlertDialogOverlay]',
  standalone: true,
  host: {
    '[attr.data-state]': 'context.open() ? "open" : "closed"',
    // No click-to-close — intentionally blocks dismissal via overlay
  },
})
export class AspectAlertDialogOverlay {
  protected readonly context = inject(ALERT_DIALOG_CONTEXT);
}
