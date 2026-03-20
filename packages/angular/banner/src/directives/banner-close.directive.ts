import { Directive, inject } from '@angular/core';
import { BANNER_CONTEXT } from '../models/banner-context';

@Directive({
  selector: '[aspectBannerClose]',
  standalone: true,
  host: {
    'type': 'button',
    '[attr.aria-label]': '"Dismiss"',
    '(click)': 'context.dismiss()',
  },
})
export class AspectBannerClose {
  protected readonly context = inject(BANNER_CONTEXT);
}
