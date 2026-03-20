import { Directive, inject } from '@angular/core';
import { COLOR_PICKER_CONTEXT } from '../models/color-picker-context';

@Directive({
  selector: '[aspectColorPreview]',
  standalone: true,
  host: {
    '[style.background-color]': 'context.cssColor()',
    '[attr.aria-label]': '"Current color: " + context.hex()',
  },
})
export class AspectColorPreview {
  protected readonly context = inject(COLOR_PICKER_CONTEXT);
}
