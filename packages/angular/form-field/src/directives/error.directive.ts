import { Directive, inject, OnInit, OnDestroy } from '@angular/core';
import { FORM_FIELD_CONTEXT } from '../models/form-field-context';

@Directive({
  selector: '[aspectError]',
  standalone: true,
  host: {
    '[attr.id]': 'context?.errorId',
    'role': 'alert',
  },
})
export class AspectError implements OnInit, OnDestroy {
  protected readonly context = inject(FORM_FIELD_CONTEXT, { optional: true });

  ngOnInit(): void {
    this.context?.setHasError(true);
  }

  ngOnDestroy(): void {
    this.context?.setHasError(false);
  }
}
