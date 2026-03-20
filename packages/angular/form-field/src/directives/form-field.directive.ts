import { Directive, signal } from '@angular/core';
import { uniqueId } from '@aspect-ui/angular/utils';
import { FORM_FIELD_CONTEXT, FormFieldContext } from '../models/form-field-context';

@Directive({
  selector: '[aspectFormField]',
  standalone: true,
  providers: [
    {
      provide: FORM_FIELD_CONTEXT,
      useFactory: (): FormFieldContext => {
        const id = uniqueId('aspect-field');
        const hasDescription = signal(false);
        const hasError = signal(false);
        return {
          fieldId: id,
          labelId: `${id}-label`,
          descriptionId: `${id}-desc`,
          errorId: `${id}-error`,
          hasDescription: hasDescription.asReadonly(),
          hasError: hasError.asReadonly(),
          setHasDescription: (v: boolean) => hasDescription.set(v),
          setHasError: (v: boolean) => hasError.set(v),
        };
      },
    },
  ],
})
export class AspectFormField {}
