import { Directive, inject, OnInit, OnDestroy } from '@angular/core';
import { FORM_FIELD_CONTEXT } from '../models/form-field-context';

@Directive({
  selector: '[aspectDescription]',
  standalone: true,
  host: {
    '[attr.id]': 'context?.descriptionId',
  },
})
export class AspectDescription implements OnInit, OnDestroy {
  protected readonly context = inject(FORM_FIELD_CONTEXT, { optional: true });

  ngOnInit(): void {
    this.context?.setHasDescription(true);
  }

  ngOnDestroy(): void {
    this.context?.setHasDescription(false);
  }
}
