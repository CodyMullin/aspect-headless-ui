import { Directive, inject, DestroyRef } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { TOOLTIP_CONTEXT } from '../models/tooltip-context';

@Directive({
  selector: '[aspectTooltipTrigger]',
  standalone: true,
  host: {
    '[attr.aria-describedby]': 'context.open() ? context.tooltipId : null',
    '(pointerenter)': 'scheduleShow()',
    '(pointerleave)': 'scheduleHide()',
    '(focus)': 'scheduleShow()',
    '(blur)': 'scheduleHide()',
    '(keydown.escape)': 'hideImmediately()',
  },
})
export class AspectTooltipTrigger {
  protected readonly context = inject(TOOLTIP_CONTEXT);
  private readonly el = injectElementRef();
  private readonly destroyRef = inject(DestroyRef);

  private showTimer: ReturnType<typeof setTimeout> | null = null;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => this.clearTimers());
  }

  protected scheduleShow(): void {
    this.clearTimers();
    this.context.triggerElement = this.el.nativeElement;
    this.showTimer = setTimeout(() => {
      this.context.open.set(true);
    }, this.context.showDelay());
  }

  protected scheduleHide(): void {
    this.clearTimers();
    this.hideTimer = setTimeout(() => {
      this.context.open.set(false);
    }, this.context.hideDelay());
  }

  protected hideImmediately(): void {
    this.clearTimers();
    this.context.open.set(false);
  }

  private clearTimers(): void {
    if (this.showTimer) { clearTimeout(this.showTimer); this.showTimer = null; }
    if (this.hideTimer) { clearTimeout(this.hideTimer); this.hideTimer = null; }
  }
}
