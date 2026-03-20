import { computed, Directive, inject } from '@angular/core';
import { CHECKBOX_CONTEXT } from '../models/checkbox-context';

@Directive({
  selector: '[aspectCheckboxIndicator]',
  standalone: true,
  host: {
    '[attr.data-checked]': 'context.checked() ? "" : null',
    '[attr.data-indeterminate]': 'context.indeterminate() ? "" : null',
    '[style.display]': 'isVisible() ? null : "none"',
  },
})
export class AspectCheckboxIndicator {
  protected readonly context = inject(CHECKBOX_CONTEXT);

  protected readonly isVisible = computed(
    () => this.context.checked() || this.context.indeterminate()
  );
}
