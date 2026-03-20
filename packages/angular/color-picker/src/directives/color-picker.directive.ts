import { computed, Directive, effect, model, signal } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import { provideValueAccessor } from '@aspect-ui/angular/utils';
import { COLOR_PICKER_CONTEXT, ColorPickerContext } from '../models/color-picker-context';
import { hslToRgb, hslToHex, hslToCss, hexToHsl } from '../services/color-utils';

@Directive({
  selector: '[aspectColorPicker]',
  standalone: true,
  providers: [
    provideValueAccessor(AspectColorPicker),
    { provide: COLOR_PICKER_CONTEXT, useExisting: AspectColorPicker },
  ],
})
export class AspectColorPicker implements ControlValueAccessor, ColorPickerContext {
  readonly color = model('#3b82f6');
  readonly hue = signal(217);
  readonly saturation = signal(91);
  readonly lightness = signal(60);
  readonly hex = signal('#3b82f6');

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};
  private syncing = false;

  readonly rgb = computed(() => hslToRgb(this.hue(), this.saturation(), this.lightness()));
  readonly hsl = computed(() => ({ h: this.hue(), s: this.saturation(), l: this.lightness() }));
  readonly cssColor = computed(() => hslToCss(this.hue(), this.saturation(), this.lightness()));

  constructor() {
    // Sync HSL -> hex -> color output
    effect(() => {
      if (this.syncing) return;
      const newHex = hslToHex(this.hue(), this.saturation(), this.lightness());
      this.syncing = true;
      this.hex.set(newHex);
      this.color.set(newHex);
      this.onChange(newHex);
      this.onTouched();
      this.syncing = false;
    });

    // Sync incoming color -> HSL
    effect(() => {
      if (this.syncing) return;
      const c = this.color();
      const hsl = hexToHsl(c);
      if (hsl) {
        this.syncing = true;
        this.hue.set(hsl.h);
        this.saturation.set(hsl.s);
        this.lightness.set(hsl.l);
        this.hex.set(c);
        this.syncing = false;
      }
    });
  }

  setFromHex(hex: string): void {
    const hsl = hexToHsl(hex);
    if (hsl) {
      this.hue.set(hsl.h);
      this.saturation.set(hsl.s);
      this.lightness.set(hsl.l);
    }
  }

  setFromHSL(h: number, s: number, l: number): void {
    this.hue.set(h);
    this.saturation.set(s);
    this.lightness.set(l);
  }

  writeValue(value: string): void {
    if (value) this.color.set(value);
  }

  registerOnChange(fn: (value: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
}
