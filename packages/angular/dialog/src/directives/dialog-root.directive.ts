import { Directive, model, signal } from '@angular/core';
import { uniqueId } from '@aspect-ui/angular/utils';
import { DIALOG_CONTEXT, DialogContext } from '../models/dialog-context';

@Directive({
  selector: '[aspectDialogRoot]',
  standalone: true,
  providers: [
    {
      provide: DIALOG_CONTEXT,
      useExisting: AspectDialogRoot,
    },
  ],
})
export class AspectDialogRoot implements DialogContext {
  readonly open = model(false);

  private readonly id = uniqueId('aspect-dialog');
  readonly titleId = `${this.id}-title`;
  readonly descriptionId = `${this.id}-desc`;
  readonly contentId = `${this.id}-content`;
  triggerElement: HTMLElement | null = null;
}
