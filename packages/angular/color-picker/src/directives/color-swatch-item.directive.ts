import { computed, Directive, inject, input } from '@angular/core';
import { COLOR_PICKER_CONTEXT } from '../models/color-picker-context';

@Directive({
  selector: '[aspectColorSwatchItem]',
  standalone: true,
  host: {
    'role': 'option',
    '[attr.aria-selected]': 'isSelected()',
    '[attr.aria-label]': 'color()',
    '[attr.data-selected]': 'isSelected() ? "" : null',
    '[style.background-color]': 'color()',
    '[attr.tabindex]': '0',
    '(click)': 'select()',
    '(keydown.enter)': 'select()',
    '(keydown.space)': '$event.preventDefault(); select()',
  },
})
export class AspectColorSwatchItem {
  private readonly context = inject(COLOR_PICKER_CONTEXT);
  readonly color = input.required<string>();

  protected readonly isSelected = computed(
    () => this.context.hex().toLowerCase() === this.color().toLowerCase()
  );

  protected select(): void {
    this.context.setFromHex(this.color());
  }
}
