import { Directive, inject } from '@angular/core';
import { COLOR_PICKER_CONTEXT } from '../models/color-picker-context';

@Directive({
  selector: 'input[aspectColorInput]',
  standalone: true,
  host: {
    '[value]': 'context.hex()',
    '(change)': 'onInput($event)',
    '(keydown.enter)': 'onInput($event)',
  },
})
export class AspectColorInput {
  protected readonly context = inject(COLOR_PICKER_CONTEXT);

  protected onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    if (/^#?[0-9a-fA-F]{6}$/.test(value)) {
      this.context.setFromHex(value.startsWith('#') ? value : `#${value}`);
    }
  }
}
