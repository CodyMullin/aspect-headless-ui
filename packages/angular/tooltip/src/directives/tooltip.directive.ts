import { Directive, input, signal } from '@angular/core';
import { uniqueId } from '@aspect-ui/angular/utils';
import { TOOLTIP_CONTEXT, TooltipContext } from '../models/tooltip-context';
import type { Placement } from '@floating-ui/dom';

@Directive({
  selector: '[aspectTooltip]',
  standalone: true,
  providers: [
    {
      provide: TOOLTIP_CONTEXT,
      useExisting: AspectTooltip,
    },
  ],
})
export class AspectTooltip implements TooltipContext {
  readonly open = signal(false);
  readonly placement = input<Placement>('top');
  readonly showDelay = input(700);
  readonly hideDelay = input(300);

  readonly tooltipId = uniqueId('aspect-tooltip');
  triggerElement: HTMLElement | null = null;
}
