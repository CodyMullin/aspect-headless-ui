import { InjectionToken, Signal, WritableSignal } from '@angular/core';
import type { HSL, RGB } from '../services/color-utils';

export interface ColorPickerContext {
  readonly hue: WritableSignal<number>;
  readonly saturation: WritableSignal<number>;
  readonly lightness: WritableSignal<number>;
  readonly hex: WritableSignal<string>;
  readonly rgb: Signal<RGB>;
  readonly hsl: Signal<HSL>;
  readonly cssColor: Signal<string>;
  setFromHex(hex: string): void;
  setFromHSL(h: number, s: number, l: number): void;
}

export const COLOR_PICKER_CONTEXT = new InjectionToken<ColorPickerContext>('AspectColorPickerContext');
