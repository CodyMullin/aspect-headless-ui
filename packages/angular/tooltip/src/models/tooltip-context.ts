import { InjectionToken, WritableSignal } from '@angular/core';
import type { Placement } from '@floating-ui/dom';

export interface TooltipContext {
  readonly open: WritableSignal<boolean>;
  readonly tooltipId: string;
  readonly placement: () => Placement;
  readonly showDelay: () => number;
  readonly hideDelay: () => number;
  triggerElement: HTMLElement | null;
}

export const TOOLTIP_CONTEXT = new InjectionToken<TooltipContext>('AspectTooltipContext');
