import { computed, Directive, inject, input } from '@angular/core';
import { RADIO_GROUP_CONTEXT } from '../models/radio-group-context';
import { RADIO_ITEM_CONTEXT, RadioItemContext } from '../models/radio-item-context';

@Directive({
  selector: '[aspectRadioItem]',
  standalone: true,
  providers: [
    {
      provide: RADIO_ITEM_CONTEXT,
      useExisting: AspectRadioItem,
    },
  ],
  host: {
    'role': 'radio',
    '[attr.aria-checked]': 'isSelected()',
    '[attr.data-checked]': 'isSelected() ? "" : null',
    '[attr.data-disabled]': 'context.disabled() ? "" : null',
    '[attr.tabindex]': 'isSelected() ? "0" : "-1"',
    '(click)': 'select()',
    '(keydown)': 'handleKeydown($event)',
  },
})
export class AspectRadioItem implements RadioItemContext {
  protected readonly context = inject(RADIO_GROUP_CONTEXT);
  readonly value = input.required<string>();

  readonly isSelected = computed(() => this.context.value() === this.value());

  protected select(): void {
    if (this.context.disabled()) return;
    this.context.select(this.value());
  }

  protected handleKeydown(event: KeyboardEvent): void {
    if (event.key === ' ') {
      event.preventDefault();
      this.select();
    }
  }
}
