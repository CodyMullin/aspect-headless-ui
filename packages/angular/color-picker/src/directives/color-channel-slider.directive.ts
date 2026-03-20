import { computed, Directive, inject, input } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { COLOR_PICKER_CONTEXT } from '../models/color-picker-context';

export type ColorChannel = 'hue' | 'saturation' | 'lightness';

@Directive({
  selector: '[aspectColorChannelSlider]',
  standalone: true,
  host: {
    'role': 'slider',
    '[attr.aria-valuenow]': 'value()',
    '[attr.aria-valuemin]': '0',
    '[attr.aria-valuemax]': 'max()',
    '[attr.aria-label]': 'channel()',
    '[attr.tabindex]': '0',
    '(pointerdown)': 'onPointerDown($event)',
    '(keydown)': 'onKeydown($event)',
  },
})
export class AspectColorChannelSlider {
  private readonly el = injectElementRef();
  private readonly context = inject(COLOR_PICKER_CONTEXT);

  readonly channel = input.required<ColorChannel>();

  protected readonly max = computed(() => this.channel() === 'hue' ? 360 : 100);

  protected readonly value = computed(() => {
    switch (this.channel()) {
      case 'hue': return this.context.hue();
      case 'saturation': return this.context.saturation();
      case 'lightness': return this.context.lightness();
    }
  });

  private setValue(val: number): void {
    const clamped = Math.max(0, Math.min(this.max(), Math.round(val)));
    switch (this.channel()) {
      case 'hue': this.context.hue.set(clamped); break;
      case 'saturation': this.context.saturation.set(clamped); break;
      case 'lightness': this.context.lightness.set(clamped); break;
    }
  }

  protected onPointerDown(event: PointerEvent): void {
    event.preventDefault();
    this.updateFromPointer(event);

    const onMove = (e: PointerEvent) => this.updateFromPointer(e);
    const onUp = () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
    };
    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
  }

  private updateFromPointer(event: PointerEvent): void {
    const rect = this.el.nativeElement.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    this.setValue(percent * this.max());
  }

  protected onKeydown(event: KeyboardEvent): void {
    const step = this.channel() === 'hue' ? 1 : 1;
    const bigStep = this.channel() === 'hue' ? 10 : 5;

    switch (event.key) {
      case 'ArrowRight': case 'ArrowUp':
        event.preventDefault(); this.setValue(this.value() + step); break;
      case 'ArrowLeft': case 'ArrowDown':
        event.preventDefault(); this.setValue(this.value() - step); break;
      case 'PageUp':
        event.preventDefault(); this.setValue(this.value() + bigStep); break;
      case 'PageDown':
        event.preventDefault(); this.setValue(this.value() - bigStep); break;
      case 'Home':
        event.preventDefault(); this.setValue(0); break;
      case 'End':
        event.preventDefault(); this.setValue(this.max()); break;
    }
  }
}
