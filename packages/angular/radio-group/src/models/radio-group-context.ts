import { InjectionToken, WritableSignal, Signal } from '@angular/core';

export interface RadioGroupContext {
  readonly value: WritableSignal<string>;
  readonly disabled: Signal<boolean>;
  select(value: string): void;
}

export const RADIO_GROUP_CONTEXT = new InjectionToken<RadioGroupContext>('AspectRadioGroupContext');
