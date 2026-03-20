import { computed, Directive, inject, input } from '@angular/core';
import { SELECT_CONTEXT } from '../models/select-context';

@Directive({
  selector: '[aspectSelectValue]',
  standalone: true,
  host: {
    '[textContent]': 'displayValue()',
  },
})
export class AspectSelectValue {
  private readonly context = inject(SELECT_CONTEXT);

  readonly placeholder = input('');

  protected readonly displayValue = computed(() => {
    const val = this.context.value();
    if (!val) return this.placeholder();
    return this.context.getLabel(val);
  });
}
