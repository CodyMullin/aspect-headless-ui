import { Directive, input, model } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import { provideValueAccessor } from '@aspect-ui/angular/utils';
import { RADIO_GROUP_CONTEXT, RadioGroupContext } from '../models/radio-group-context';

@Directive({
  selector: '[aspectRadioGroup]',
  standalone: true,
  providers: [
    provideValueAccessor(AspectRadioGroup),
    {
      provide: RADIO_GROUP_CONTEXT,
      useExisting: AspectRadioGroup,
    },
  ],
  host: {
    'role': 'radiogroup',
    '[attr.aria-orientation]': 'orientation()',
    '[attr.data-disabled]': 'disabled() ? "" : null',
  },
})
export class AspectRadioGroup implements ControlValueAccessor, RadioGroupContext {
  readonly value = model('');
  readonly disabled = input(false);
  readonly orientation = input<'horizontal' | 'vertical'>('vertical');

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  select(val: string): void {
    if (this.disabled()) return;
    this.value.set(val);
    this.onChange(val);
    this.onTouched();
  }

  writeValue(value: string): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
}
