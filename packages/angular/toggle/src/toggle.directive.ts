import { computed, Directive, inject, input, model } from '@angular/core';
import { FORM_FIELD_CONTEXT } from '@aspect-ui/angular/form-field';

@Directive({
  selector: '[aspectToggle]',
  standalone: true,
  host: {
    'role': 'button',
    '[attr.id]': 'formField?.fieldId',
    '[attr.aria-pressed]': 'pressed()',
    '[attr.aria-labelledby]': 'formField?.labelId',
    '[attr.aria-describedby]': 'ariaDescribedBy()',
    '[attr.tabindex]': '0',
    '[attr.data-pressed]': 'pressed() ? "" : null',
    '[attr.data-disabled]': 'disabled() ? "" : null',
    '[attr.aria-disabled]': 'disabled() || null',
    '(click)': 'toggle()',
    '(keydown)': 'handleKeydown($event)',
  },
})
export class AspectToggle {
  protected readonly formField = inject(FORM_FIELD_CONTEXT, { optional: true });

  readonly pressed = model(false);
  readonly disabled = input(false);

  protected readonly ariaDescribedBy = computed(() => {
    if (!this.formField) return null;
    const parts: string[] = [];
    if (this.formField.hasDescription()) parts.push(this.formField.descriptionId);
    if (this.formField.hasError()) parts.push(this.formField.errorId);
    return parts.length > 0 ? parts.join(' ') : null;
  });

  protected toggle(): void {
    if (this.disabled()) return;
    this.pressed.update((v) => !v);
  }

  protected handleKeydown(event: KeyboardEvent): void {
    if (this.disabled()) return;

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.toggle();
    }
  }
}
