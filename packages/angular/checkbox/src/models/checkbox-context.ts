import { InjectionToken, Signal } from '@angular/core';

export interface CheckboxContext {
  readonly checked: Signal<boolean>;
  readonly indeterminate: Signal<boolean>;
}

export const CHECKBOX_CONTEXT = new InjectionToken<CheckboxContext>('AspectCheckboxContext');
