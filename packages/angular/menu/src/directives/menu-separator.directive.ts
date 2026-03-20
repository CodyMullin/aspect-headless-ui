import { Directive } from '@angular/core';

@Directive({
  selector: '[aspectMenuSeparator]',
  standalone: true,
  host: {
    'role': 'separator',
  },
})
export class AspectMenuSeparator {}
