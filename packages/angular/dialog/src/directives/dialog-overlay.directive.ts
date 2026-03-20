import { Directive, inject } from '@angular/core';
import { DIALOG_CONTEXT } from '../models/dialog-context';

@Directive({
  selector: '[aspectDialogOverlay]',
  standalone: true,
  host: {
    '[attr.data-state]': 'context.open() ? "open" : "closed"',
    '(click)': 'close()',
  },
})
export class AspectDialogOverlay {
  protected readonly context = inject(DIALOG_CONTEXT);

  protected close(): void {
    this.context.open.set(false);
  }
}
