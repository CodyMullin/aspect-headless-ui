import { InjectionToken, WritableSignal } from '@angular/core';
import type { Placement } from '@floating-ui/dom';

export interface PopoverContext {
  readonly open: WritableSignal<boolean>;
  readonly popoverId: string;
  readonly placement: () => Placement;
  triggerElement: HTMLElement | null;
}

export const POPOVER_CONTEXT = new InjectionToken<PopoverContext>('AspectPopoverContext');
