import { Directive, inject } from '@angular/core';
import { COLOR_PICKER_CONTEXT } from '../models/color-picker-context';

@Directive({
  selector: '[aspectColorAreaThumb]',
  standalone: true,
  host: {
    '[style.left.%]': 'context.saturation()',
    '[style.top.%]': '100 - context.lightness()',
    '[style.background-color]': 'context.cssColor()',
  },
})
export class AspectColorAreaThumb {
  protected readonly context = inject(COLOR_PICKER_CONTEXT);
}
