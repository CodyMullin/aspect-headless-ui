import { Directive, inject } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { SLIDER_CONTEXT } from '../models/slider-context';

@Directive({
  selector: '[aspectSliderTrack]',
  standalone: true,
  host: {
    '[attr.data-orientation]': 'context.orientation()',
    '(pointerdown)': 'handlePointerDown($event)',
  },
})
export class AspectSliderTrack {
  protected readonly context = inject(SLIDER_CONTEXT);
  private readonly el = injectElementRef();

  protected handlePointerDown(event: PointerEvent): void {
    if (this.context.disabled()) return;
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
    const isHorizontal = this.context.orientation() === 'horizontal';

    let percent: number;
    if (isHorizontal) {
      percent = (event.clientX - rect.left) / rect.width;
    } else {
      percent = 1 - (event.clientY - rect.top) / rect.height;
    }

    percent = Math.max(0, Math.min(1, percent));
    const value = this.context.min() + percent * (this.context.max() - this.context.min());
    this.context.setValue(value);
  }
}
