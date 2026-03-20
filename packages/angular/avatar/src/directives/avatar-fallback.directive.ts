import { computed, Directive, inject, input } from '@angular/core';
import { AVATAR_CONTEXT } from '../models/avatar-context';

@Directive({
  selector: '[aspectAvatarFallback]',
  standalone: true,
  host: {
    'role': 'img',
    '[attr.aria-label]': 'ariaLabel()',
    '[style.display]': 'isVisible() ? null : "none"',
  },
})
export class AspectAvatarFallback {
  private readonly context = inject(AVATAR_CONTEXT);

  readonly ariaLabel = input<string>('');

  protected readonly isVisible = computed(() => {
    const status = this.context.status();
    return status !== 'loaded';
  });
}
