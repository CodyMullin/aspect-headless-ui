import { Directive, inject } from '@angular/core';
import { SLIDER_CONTEXT } from '../models/slider-context';

@Directive({
  selector: '[aspectSliderThumb]',
  standalone: true,
  host: {
    'role': 'slider',
    '[attr.data-orientation]': 'context.orientation()',
    '[attr.aria-valuenow]': 'context.value()',
    '[attr.aria-valuemin]': 'context.min()',
    '[attr.aria-valuemax]': 'context.max()',
    '[attr.aria-orientation]': 'context.orientation()',
    '[attr.aria-disabled]': 'context.disabled() || null',
    '[attr.tabindex]': 'context.disabled() ? "-1" : "0"',
    '[attr.data-disabled]': 'context.disabled() ? "" : null',
    '[style.left]': 'context.orientation() === "horizontal" ? context.percent() + "%" : null',
    '[style.bottom]': 'context.orientation() === "vertical" ? context.percent() + "%" : null',
    '(keydown)': 'handleKeydown($event)',
  },
})
export class AspectSliderThumb {
  protected readonly context = inject(SLIDER_CONTEXT);

  protected handleKeydown(event: KeyboardEvent): void {
    if (this.context.disabled()) return;

    const step = this.context.step();
    const bigStep = step * 10;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowUp':
        event.preventDefault();
        this.context.setValue(this.context.value() + step);
        break;
      case 'ArrowLeft':
      case 'ArrowDown':
        event.preventDefault();
        this.context.setValue(this.context.value() - step);
        break;
      case 'PageUp':
        event.preventDefault();
        this.context.setValue(this.context.value() + bigStep);
        break;
      case 'PageDown':
        event.preventDefault();
        this.context.setValue(this.context.value() - bigStep);
        break;
      case 'Home':
        event.preventDefault();
        this.context.setValue(this.context.min());
        break;
      case 'End':
        event.preventDefault();
        this.context.setValue(this.context.max());
        break;
    }
  }
}
