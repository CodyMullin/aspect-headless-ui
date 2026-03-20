import { computed, Directive, inject, input } from '@angular/core';
import { COLOR_PICKER_CONTEXT } from '../models/color-picker-context';
import type { ColorChannel } from './color-channel-slider.directive';

@Directive({
  selector: '[aspectColorChannelSliderThumb]',
  standalone: true,
  host: {
    '[style.left.%]': 'percent()',
    '[style.background-color]': 'thumbColor()',
  },
})
export class AspectColorChannelSliderThumb {
  private readonly context = inject(COLOR_PICKER_CONTEXT);
  readonly channel = input.required<ColorChannel>();

  protected readonly percent = computed(() => {
    switch (this.channel()) {
      case 'hue': return (this.context.hue() / 360) * 100;
      case 'saturation': return this.context.saturation();
      case 'lightness': return this.context.lightness();
    }
  });

  protected readonly thumbColor = computed(() => this.context.cssColor());
}
