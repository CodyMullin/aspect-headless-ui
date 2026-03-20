import { Directive, input, model, output } from '@angular/core';
import { BANNER_CONTEXT, BannerContext, BannerVariant } from '../models/banner-context';

@Directive({
  selector: '[aspectBanner]',
  standalone: true,
  providers: [
    {
      provide: BANNER_CONTEXT,
      useExisting: AspectBanner,
    },
  ],
  host: {
    '[attr.role]': 'variant() === "error" || variant() === "warning" ? "alert" : "status"',
    '[attr.data-variant]': 'variant()',
    '[attr.data-open]': 'open() ? "" : null',
  },
})
export class AspectBanner implements BannerContext {
  readonly variant = input<BannerVariant>('info');
  readonly open = model(true);
  readonly dismissed = output<void>();

  dismiss(): void {
    this.open.set(false);
    this.dismissed.emit();
  }
}
