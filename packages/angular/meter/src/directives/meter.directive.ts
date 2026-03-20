import { computed, Directive, inject, input } from '@angular/core';
import { FORM_FIELD_CONTEXT } from '@aspect-ui/angular/form-field';
import { METER_CONTEXT, MeterContext, MeterState } from '../models/meter-context';

@Directive({
  selector: '[aspectMeter]',
  standalone: true,
  providers: [
    {
      provide: METER_CONTEXT,
      useExisting: AspectMeter,
    },
  ],
  host: {
    'role': 'meter',
    '[attr.id]': 'formField?.fieldId',
    '[attr.aria-valuenow]': 'value()',
    '[attr.aria-valuemin]': 'min()',
    '[attr.aria-valuemax]': 'max()',
    '[attr.aria-valuetext]': 'valueText()',
    '[attr.aria-labelledby]': 'formField?.labelId',
    '[attr.data-state]': 'state()',
    '[attr.data-value]': 'value()',
  },
})
export class AspectMeter implements MeterContext {
  protected readonly formField = inject(FORM_FIELD_CONTEXT, { optional: true });

  readonly value = input(0);
  readonly min = input(0);
  readonly max = input(100);
  readonly low = input<number | undefined>(undefined);
  readonly high = input<number | undefined>(undefined);
  readonly optimum = input<number | undefined>(undefined);
  readonly valueText = input<string | undefined>(undefined);

  readonly percent = computed(() => {
    const range = this.max() - this.min();
    if (range <= 0) return 0;
    return ((this.value() - this.min()) / range) * 100;
  });

  readonly state = computed<MeterState>(() => {
    const val = this.value();
    const lo = this.low() ?? this.min();
    const hi = this.high() ?? this.max();

    if (val <= lo) return 'low';
    if (val >= hi) return 'high';
    return 'optimum';
  });
}
