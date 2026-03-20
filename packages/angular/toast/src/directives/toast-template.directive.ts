import { Directive, TemplateRef, inject } from '@angular/core';
import { Toast } from '../models/toast-config';

@Directive({
  selector: 'ng-template[aspectToastTemplate]',
  standalone: true,
})
export class AspectToastTemplate {
  readonly templateRef = inject(TemplateRef<{ $implicit: Toast }>);
}
