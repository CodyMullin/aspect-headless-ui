import { Directive, inject } from '@angular/core';
import { SWITCH_CONTEXT } from '../models/switch-context';

@Directive({
  selector: '[aspectSwitchThumb]',
  standalone: true,
  host: {
    '[attr.data-checked]': 'context.checked() ? "" : null',
  },
})
export class AspectSwitchThumb {
  protected readonly context = inject(SWITCH_CONTEXT);
}
