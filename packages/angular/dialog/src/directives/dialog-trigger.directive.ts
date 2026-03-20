import { Directive, inject } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { DIALOG_CONTEXT } from '../models/dialog-context';

@Directive({
  selector: '[aspectDialogTrigger]',
  standalone: true,
  host: {
    '[attr.aria-haspopup]': '"dialog"',
    '[attr.aria-expanded]': 'context.open()',
    '[attr.aria-controls]': 'context.open() ? context.contentId : null',
    '(click)': 'openDialog()',
  },
})
export class AspectDialogTrigger {
  protected readonly context = inject(DIALOG_CONTEXT);
  private readonly el = injectElementRef();

  protected openDialog(): void {
    this.context.triggerElement = this.el.nativeElement;
    this.context.open.set(true);
  }
}
