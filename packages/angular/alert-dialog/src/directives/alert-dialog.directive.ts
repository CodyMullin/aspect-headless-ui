import { Directive, model, output } from '@angular/core';
import { uniqueId } from '@aspect-ui/angular/utils';
import { ALERT_DIALOG_CONTEXT, AlertDialogContext } from '../models/alert-dialog-context';

@Directive({
  selector: '[aspectAlertDialog]',
  standalone: true,
  providers: [
    {
      provide: ALERT_DIALOG_CONTEXT,
      useExisting: AspectAlertDialog,
    },
  ],
})
export class AspectAlertDialog implements AlertDialogContext {
  readonly open = model(false);
  readonly action = output<void>();
  readonly cancel = output<void>();

  private readonly id = uniqueId('aspect-alert-dialog');
  readonly titleId = `${this.id}-title`;
  readonly descriptionId = `${this.id}-desc`;
  readonly contentId = `${this.id}-content`;
  triggerElement: HTMLElement | null = null;

  close(): void {
    this.open.set(false);
  }
}
