import { computed, Directive, inject, input, model } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import { provideValueAccessor } from '@aspect-ui/angular/utils';
import { FORM_FIELD_CONTEXT } from '@aspect-ui/angular/form-field';
import { CHECKBOX_CONTEXT, CheckboxContext } from '../models/checkbox-context';

@Directive({
  selector: '[aspectCheckbox]',
  standalone: true,
  providers: [
    provideValueAccessor(AspectCheckbox),
    {
      provide: CHECKBOX_CONTEXT,
      useExisting: AspectCheckbox,
    },
  ],
  host: {
    'role': 'checkbox',
    '[attr.id]': 'formField?.fieldId',
    '[attr.aria-checked]': 'ariaChecked()',
    '[attr.aria-labelledby]': 'formField?.labelId',
    '[attr.aria-describedby]': 'ariaDescribedBy()',
    '[attr.tabindex]': '0',
    '[attr.data-checked]': 'checked() ? "" : null',
    '[attr.data-indeterminate]': 'indeterminate() ? "" : null',
    '[attr.data-disabled]': 'disabled() ? "" : null',
    '[attr.aria-disabled]': 'disabled() || null',
    '(click)': 'toggle()',
    '(keydown)': 'handleKeydown($event)',
  },
})
export class AspectCheckbox implements ControlValueAccessor, CheckboxContext {
  protected readonly formField = inject(FORM_FIELD_CONTEXT, { optional: true });

  readonly checked = model(false);
  readonly indeterminate = model(false);
  readonly disabled = input(false);

  private onChange: (value: boolean) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly ariaChecked = computed(() => {
    if (this.indeterminate()) return 'mixed';
    return this.checked() ? 'true' : 'false';
  });

  protected readonly ariaDescribedBy = computed(() => {
    if (!this.formField) return null;
    const parts: string[] = [];
    if (this.formField.hasDescription()) parts.push(this.formField.descriptionId);
    if (this.formField.hasError()) parts.push(this.formField.errorId);
    return parts.length > 0 ? parts.join(' ') : null;
  });

  protected toggle(): void {
    if (this.disabled()) return;
    this.indeterminate.set(false);
    this.checked.update((v) => !v);
    this.onChange(this.checked());
    this.onTouched();
  }

  protected handleKeydown(event: KeyboardEvent): void {
    if (this.disabled()) return;
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      this.toggle();
    }
  }

  writeValue(value: boolean): void {
    this.checked.set(!!value);
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    // disabled is an input; CVA disabled state handled by form control
  }
}
