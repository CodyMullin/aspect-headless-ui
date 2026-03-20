import { Directive, inject } from '@angular/core';
import { ALERT_DIALOG_CONTEXT } from '../models/alert-dialog-context';
import { AspectAlertDialog } from './alert-dialog.directive';

@Directive({
  selector: '[aspectAlertDialogAction]',
  standalone: true,
  host: {
    '(click)': 'handleAction()',
  },
})
export class AspectAlertDialogAction {
  private readonly context = inject(ALERT_DIALOG_CONTEXT);
  private readonly root = inject(AspectAlertDialog);

  protected handleAction(): void {
    this.root.action.emit();
    this.context.close();
  }
}
