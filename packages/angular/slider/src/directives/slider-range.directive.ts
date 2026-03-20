import { Directive, inject } from '@angular/core';
import { SLIDER_CONTEXT } from '../models/slider-context';

@Directive({
  selector: '[aspectSliderRange]',
  standalone: true,
  host: {
    '[attr.data-orientation]': 'context.orientation()',
    '[style.width]': 'context.orientation() === "horizontal" ? context.percent() + "%" : null',
    '[style.height]': 'context.orientation() === "vertical" ? context.percent() + "%" : null',
  },
})
export class AspectSliderRange {
  protected readonly context = inject(SLIDER_CONTEXT);
}
