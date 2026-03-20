import { Directive, inject } from '@angular/core';
import { METER_CONTEXT } from '../models/meter-context';

@Directive({
  selector: '[aspectMeterIndicator]',
  standalone: true,
  host: {
    '[attr.data-state]': 'context.state()',
    '[style.width.%]': 'context.percent()',
  },
})
export class AspectMeterIndicator {
  protected readonly context = inject(METER_CONTEXT);
}
