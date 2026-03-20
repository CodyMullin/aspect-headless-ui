import { Directive } from '@angular/core';

@Directive({
  selector: '[aspectColorSwatch]',
  standalone: true,
  host: {
    'role': 'listbox',
    '[attr.aria-label]': '"Color swatches"',
  },
})
export class AspectColorSwatch {}
