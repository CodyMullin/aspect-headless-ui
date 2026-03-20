import { InjectionToken, Signal, WritableSignal } from '@angular/core';

export interface SliderContext {
  readonly value: WritableSignal<number>;
  readonly min: Signal<number>;
  readonly max: Signal<number>;
  readonly step: Signal<number>;
  readonly disabled: Signal<boolean>;
  readonly orientation: Signal<'horizontal' | 'vertical'>;
  readonly percent: Signal<number>;
  setValue(value: number): void;
}

export const SLIDER_CONTEXT = new InjectionToken<SliderContext>('AspectSliderContext');
