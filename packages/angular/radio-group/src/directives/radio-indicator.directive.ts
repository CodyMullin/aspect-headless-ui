import { Directive, inject } from '@angular/core';
import { RADIO_ITEM_CONTEXT } from '../models/radio-item-context';

@Directive({
  selector: '[aspectRadioIndicator]',
  standalone: true,
  host: {
    '[attr.data-checked]': 'item.isSelected() ? "" : null',
  },
})
export class AspectRadioIndicator {
  protected readonly item = inject(RADIO_ITEM_CONTEXT);
}
