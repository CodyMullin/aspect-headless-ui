import { Directive, input } from '@angular/core';

@Directive({
  selector: '[aspectAvatarGroup]',
  standalone: true,
  host: {
    '[attr.data-orientation]': 'orientation()',
    '[style.--aspect-avatar-spacing]': 'spacing()',
    'role': 'group',
  },
})
export class AspectAvatarGroup {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly spacing = input('-0.75rem');
}
