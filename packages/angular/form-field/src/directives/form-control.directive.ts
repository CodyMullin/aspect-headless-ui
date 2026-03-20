import { computed, Directive, inject } from '@angular/core';
import { FORM_FIELD_CONTEXT } from '../models/form-field-context';

@Directive({
  selector: '[aspectFormControl]',
  standalone: true,
  host: {
    '[attr.id]': 'context?.fieldId',
    '[attr.aria-labelledby]': 'context?.labelId',
    '[attr.aria-describedby]': 'ariaDescribedBy()',
  },
})
export class AspectFormControl {
  protected readonly context = inject(FORM_FIELD_CONTEXT, { optional: true });

  protected readonly ariaDescribedBy = computed(() => {
    if (!this.context) return null;
    const parts: string[] = [];
    if (this.context.hasDescription()) parts.push(this.context.descriptionId);
    if (this.context.hasError()) parts.push(this.context.errorId);
    return parts.length > 0 ? parts.join(' ') : null;
  });
}
