import { computed, Directive, inject } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { FORM_FIELD_CONTEXT } from '@aspect-ui/angular/form-field';
import { SELECT_CONTEXT } from '../models/select-context';

@Directive({
  selector: '[aspectSelectTrigger]',
  standalone: true,
  host: {
    'role': 'combobox',
    'aria-haspopup': 'listbox',
    '[attr.id]': 'formField?.fieldId ?? context.triggerId',
    '[attr.aria-expanded]': 'context.open()',
    '[attr.aria-controls]': 'context.open() ? context.contentId : null',
    '[attr.aria-labelledby]': 'formField?.labelId',
    '[attr.aria-describedby]': 'ariaDescribedBy()',
    '[attr.data-state]': 'context.open() ? "open" : "closed"',
    '[attr.tabindex]': '0',
    '(click)': 'toggleOpen()',
    '(keydown)': 'handleKeydown($event)',
  },
})
export class AspectSelectTrigger {
  protected readonly context = inject(SELECT_CONTEXT);
  protected readonly formField = inject(FORM_FIELD_CONTEXT, { optional: true });
  private readonly el = injectElementRef();

  protected readonly ariaDescribedBy = computed(() => {
    if (!this.formField) return null;
    const parts: string[] = [];
    if (this.formField.hasDescription()) parts.push(this.formField.descriptionId);
    if (this.formField.hasError()) parts.push(this.formField.errorId);
    return parts.length > 0 ? parts.join(' ') : null;
  });

  protected toggleOpen(): void {
    this.context.triggerElement = this.el.nativeElement;
    this.context.open.update((v) => !v);
  }

  protected handleKeydown(event: KeyboardEvent): void {
    switch (event.key) {
      case 'Enter':
      case ' ':
      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault();
        if (!this.context.open()) {
          this.context.triggerElement = this.el.nativeElement;
          this.context.open.set(true);
        }
        break;
    }
  }
}
