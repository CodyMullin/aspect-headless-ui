import { Directive, inject } from '@angular/core';
import { ALERT_DIALOG_CONTEXT } from '../models/alert-dialog-context';
import { AspectAlertDialog } from './alert-dialog.directive';

@Directive({
  selector: '[aspectAlertDialogCancel]',
  standalone: true,
  host: {
    '(click)': 'handleCancel()',
  },
})
export class AspectAlertDialogCancel {
  private readonly context = inject(ALERT_DIALOG_CONTEXT);
  private readonly root = inject(AspectAlertDialog);

  protected handleCancel(): void {
    this.root.cancel.emit();
    this.context.close();
  }
}
