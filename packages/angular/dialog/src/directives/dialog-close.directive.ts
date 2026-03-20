import { Directive, inject } from '@angular/core';
import { DIALOG_CONTEXT } from '../models/dialog-context';

@Directive({
  selector: '[aspectDialogClose]',
  standalone: true,
  host: {
    '(click)': 'close()',
  },
})
export class AspectDialogClose {
  private readonly context = inject(DIALOG_CONTEXT);

  protected close(): void {
    this.context.open.set(false);
  }
}
