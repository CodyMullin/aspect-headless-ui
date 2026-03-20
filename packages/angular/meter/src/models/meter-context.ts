import { InjectionToken, Signal } from '@angular/core';

export type MeterState = 'low' | 'high' | 'optimum';

export interface MeterContext {
  readonly value: Signal<number>;
  readonly min: Signal<number>;
  readonly max: Signal<number>;
  readonly percent: Signal<number>;
  readonly state: Signal<MeterState>;
}

export const METER_CONTEXT = new InjectionToken<MeterContext>('AspectMeterContext');
