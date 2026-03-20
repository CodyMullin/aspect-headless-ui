import { Directive, input, model } from '@angular/core';
import { uniqueId } from '@aspect-ui/angular/utils';
import { POPOVER_CONTEXT, PopoverContext } from '../models/popover-context';
import type { Placement } from '@floating-ui/dom';

@Directive({
  selector: '[aspectPopover]',
  standalone: true,
  providers: [
    {
      provide: POPOVER_CONTEXT,
      useExisting: AspectPopover,
    },
  ],
})
export class AspectPopover implements PopoverContext {
  readonly open = model(false);
  readonly placement = input<Placement>('bottom');

  readonly popoverId = uniqueId('aspect-popover');
  triggerElement: HTMLElement | null = null;
}
