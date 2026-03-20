import { InjectionToken, Signal } from '@angular/core';

export interface RadioItemContext {
  readonly isSelected: Signal<boolean>;
}

export const RADIO_ITEM_CONTEXT = new InjectionToken<RadioItemContext>('AspectRadioItemContext');
