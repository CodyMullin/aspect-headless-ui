import { Directive, inject } from '@angular/core';
import { METER_CONTEXT } from '../models/meter-context';

@Directive({
  selector: '[aspectMeterTrack]',
  standalone: true,
  host: {
    '[attr.data-state]': 'context.state()',
  },
})
export class AspectMeterTrack {
  protected readonly context = inject(METER_CONTEXT);
}
