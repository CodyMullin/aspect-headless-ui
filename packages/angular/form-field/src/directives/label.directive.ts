import { Directive, inject, OnInit } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { FORM_FIELD_CONTEXT } from '../models/form-field-context';

@Directive({
  selector: '[aspectLabel]',
  standalone: true,
  host: {
    '[attr.id]': 'context?.labelId',
    '[attr.for]': 'context?.fieldId',
  },
})
export class AspectLabel {
  protected readonly context = inject(FORM_FIELD_CONTEXT, { optional: true });
}
