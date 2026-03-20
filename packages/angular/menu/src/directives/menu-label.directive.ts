import { Directive } from '@angular/core';

@Directive({
  selector: '[aspectMenuLabel]',
  standalone: true,
  host: {
    'role': 'presentation',
  },
})
export class AspectMenuLabel {}
