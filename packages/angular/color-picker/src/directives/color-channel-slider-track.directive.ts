import { computed, Directive, inject, input } from '@angular/core';
import { COLOR_PICKER_CONTEXT } from '../models/color-picker-context';
import type { ColorChannel } from './color-channel-slider.directive';

@Directive({
  selector: '[aspectColorChannelSliderTrack]',
  standalone: true,
  host: {
    '[style.background]': 'gradient()',
  },
})
export class AspectColorChannelSliderTrack {
  private readonly context = inject(COLOR_PICKER_CONTEXT);
  readonly channel = input.required<ColorChannel>();

  protected readonly gradient = computed(() => {
    const ch = this.channel();
    const h = this.context.hue();
    const s = this.context.saturation();
    const l = this.context.lightness();

    switch (ch) {
      case 'hue':
        return 'linear-gradient(to right, hsl(0,100%,50%), hsl(60,100%,50%), hsl(120,100%,50%), hsl(180,100%,50%), hsl(240,100%,50%), hsl(300,100%,50%), hsl(360,100%,50%))';
      case 'saturation':
        return `linear-gradient(to right, hsl(${h},0%,${l}%), hsl(${h},100%,${l}%))`;
      case 'lightness':
        return `linear-gradient(to right, hsl(${h},${s}%,0%), hsl(${h},${s}%,50%), hsl(${h},${s}%,100%))`;
    }
  });
}
