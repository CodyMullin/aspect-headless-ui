import { Directive, inject } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { ALERT_DIALOG_CONTEXT } from '../models/alert-dialog-context';

@Directive({
  selector: '[aspectAlertDialogTrigger]',
  standalone: true,
  host: {
    '[attr.aria-haspopup]': '"dialog"',
    '[attr.aria-expanded]': 'context.open()',
    '[attr.aria-controls]': 'context.open() ? context.contentId : null',
    '(click)': 'openDialog()',
  },
})
export class AspectAlertDialogTrigger {
  protected readonly context = inject(ALERT_DIALOG_CONTEXT);
  private readonly el = injectElementRef();

  protected openDialog(): void {
    this.context.triggerElement = this.el.nativeElement;
    this.context.open.set(true);
  }
}
