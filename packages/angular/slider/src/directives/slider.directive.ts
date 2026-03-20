import { computed, Directive, inject, input, model } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import { provideValueAccessor } from '@aspect-ui/angular/utils';
import { FORM_FIELD_CONTEXT } from '@aspect-ui/angular/form-field';
import { SLIDER_CONTEXT, SliderContext } from '../models/slider-context';

@Directive({
  selector: '[aspectSlider]',
  standalone: true,
  providers: [
    provideValueAccessor(AspectSlider),
    {
      provide: SLIDER_CONTEXT,
      useExisting: AspectSlider,
    },
  ],
  host: {
    'role': 'group',
    '[attr.id]': 'formField?.fieldId',
    '[attr.aria-labelledby]': 'formField?.labelId',
    '[attr.data-orientation]': 'orientation()',
    '[attr.data-disabled]': 'disabled() ? "" : null',
  },
})
export class AspectSlider implements ControlValueAccessor, SliderContext {
  protected readonly formField = inject(FORM_FIELD_CONTEXT, { optional: true });

  readonly value = model(0);
  readonly min = input(0);
  readonly max = input(100);
  readonly step = input(1);
  readonly disabled = input(false);
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');

  private onChange: (value: number) => void = () => {};
  private onTouched: () => void = () => {};

  readonly percent = computed(() => {
    const range = this.max() - this.min();
    if (range <= 0) return 0;
    return ((this.value() - this.min()) / range) * 100;
  });

  setValue(val: number): void {
    if (this.disabled()) return;
    const stepped = Math.round((val - this.min()) / this.step()) * this.step() + this.min();
    const clamped = Math.min(this.max(), Math.max(this.min(), stepped));
    this.value.set(clamped);
    this.onChange(clamped);
    this.onTouched();
  }

  writeValue(value: number): void {
    this.value.set(value ?? 0);
  }

  registerOnChange(fn: (value: number) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
}
