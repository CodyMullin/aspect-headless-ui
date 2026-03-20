import { Directive, input, computed } from '@angular/core';

@Directive({
  selector: '[aspectSeparator]',
  standalone: true,
  host: {
    '[attr.role]': 'role()',
    '[attr.aria-orientation]': 'decorative() ? null : orientation()',
    '[attr.data-orientation]': 'orientation()',
  },
})
export class AspectSeparator {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly decorative = input(false);

  protected readonly role = computed(() =>
    this.decorative() ? 'none' : 'separator'
  );
}
