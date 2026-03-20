import { Directive, effect, inject, OnInit } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { COLOR_PICKER_CONTEXT } from '../models/color-picker-context';

@Directive({
  selector: 'canvas[aspectColorWheel]',
  standalone: true,
  host: {
    '(pointerdown)': 'onPointerDown($event)',
  },
})
export class AspectColorWheel implements OnInit {
  private readonly el = injectElementRef<HTMLCanvasElement>();
  private readonly context = inject(COLOR_PICKER_CONTEXT);

  ngOnInit(): void {
    this.drawWheel();
  }

  private drawWheel(): void {
    const canvas = this.el.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width;
    const center = size / 2;
    const outerRadius = center - 2;
    const innerRadius = outerRadius - 24;

    ctx.clearRect(0, 0, size, size);

    // Draw hue ring — 0° (red) at top, clockwise
    for (let angle = 0; angle < 360; angle++) {
      const drawAngle = angle - 90; // shift so 0° hue is at top
      const startAngle = ((drawAngle - 1) * Math.PI) / 180;
      const endAngle = ((drawAngle + 1) * Math.PI) / 180;
      ctx.beginPath();
      ctx.arc(center, center, outerRadius, startAngle, endAngle);
      ctx.arc(center, center, innerRadius, endAngle, startAngle, true);
      ctx.closePath();
      ctx.fillStyle = `hsl(${angle}, 100%, 50%)`;
      ctx.fill();
    }
  }

  protected onPointerDown(event: PointerEvent): void {
    event.preventDefault();
    this.updateHueFromPointer(event);

    const onMove = (e: PointerEvent) => this.updateHueFromPointer(e);
    const onUp = () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
    };
    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
  }

  private updateHueFromPointer(event: PointerEvent): void {
    const canvas = this.el.nativeElement;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    let angle = Math.atan2(y, x) * (180 / Math.PI) + 90;
    if (angle < 0) angle += 360;
    this.context.hue.set(Math.round(angle));
  }
}
