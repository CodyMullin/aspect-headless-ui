import { InjectionToken, Signal } from '@angular/core';

export interface SwitchContext {
  readonly checked: Signal<boolean>;
}

export const SWITCH_CONTEXT = new InjectionToken<SwitchContext>('AspectSwitchContext');
