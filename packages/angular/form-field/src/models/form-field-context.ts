import { InjectionToken, Signal } from '@angular/core';

export interface FormFieldContext {
  readonly fieldId: string;
  readonly labelId: string;
  readonly descriptionId: string;
  readonly errorId: string;
  readonly hasDescription: Signal<boolean>;
  readonly hasError: Signal<boolean>;
  setHasDescription(value: boolean): void;
  setHasError(value: boolean): void;
}

export const FORM_FIELD_CONTEXT = new InjectionToken<FormFieldContext>('AspectFormFieldContext');
