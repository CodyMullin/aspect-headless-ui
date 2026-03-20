import { computed, Directive, inject } from '@angular/core';
import { FORM_FIELD_CONTEXT } from '@aspect-ui/angular/form-field';

@Directive({
  selector: 'input[aspectInput], textarea[aspectInput]',
  standalone: true,
  host: {
    '[attr.id]': 'context?.fieldId',
    '[attr.aria-labelledby]': 'context?.labelId',
    '[attr.aria-describedby]': 'ariaDescribedBy()',
  },
})
export class AspectInput {
  protected readonly context = inject(FORM_FIELD_CONTEXT, { optional: true });

  protected readonly ariaDescribedBy = computed(() => {
    if (!this.context) return null;
    const parts: string[] = [];
    if (this.context.hasDescription()) parts.push(this.context.descriptionId);
    if (this.context.hasError()) parts.push(this.context.errorId);
    return parts.length > 0 ? parts.join(' ') : null;
  });
}
