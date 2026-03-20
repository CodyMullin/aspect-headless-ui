import { Directive, inject, signal } from '@angular/core';
import { AVATAR_CONTEXT, AvatarContext } from '../models/avatar-context';

@Directive({
  selector: '[aspectAvatarRoot]',
  standalone: true,
  providers: [
    {
      provide: AVATAR_CONTEXT,
      useFactory: (): AvatarContext => ({ status: signal('idle') }),
    },
  ],
  host: {
    '[attr.data-status]': 'context.status()',
  },
})
export class AspectAvatarRoot {
  protected readonly context = inject(AVATAR_CONTEXT);
}
