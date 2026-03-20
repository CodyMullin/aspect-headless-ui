import { Directive, effect, inject, OnInit } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { COLOR_PICKER_CONTEXT } from '../models/color-picker-context';

@Directive({
  selector: 'canvas[aspectColorArea]',
  standalone: true,
  host: {
    '(pointerdown)': 'onPointerDown($event)',
  },
})
export class AspectColorArea implements OnInit {
  private readonly el = injectElementRef<HTMLCanvasElement>();
  private readonly context = inject(COLOR_PICKER_CONTEXT);

  constructor() {
    effect(() => {
      // Redraw when hue changes
      this.context.hue();
      this.drawArea();
    });
  }

  ngOnInit(): void {
    this.drawArea();
  }

  private drawArea(): void {
    const canvas = this.el.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const hue = this.context.hue();

    // Horizontal: saturation 0-100, Vertical: lightness 100-0
    const imageData = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const s = (x / w) * 100;
        const l = 100 - (y / h) * 100;
        const { r, g, b } = this.hslToRgb(hue, s, l);
        const idx = (y * w + x) * 4;
        imageData.data[idx] = r;
        imageData.data[idx + 1] = g;
        imageData.data[idx + 2] = b;
        imageData.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imageData, 0, 0);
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
    const canvas = this.el.nativeElement;
    const rect = canvas.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    this.context.saturation.set(Math.round(x * 100));
    this.context.lightness.set(Math.round(100 - y * 100));
  }

  private hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
    s /= 100; l /= 100;
    const k = (n: number) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return { r: Math.round(f(0) * 255), g: Math.round(f(8) * 255), b: Math.round(f(4) * 255) };
  }
}
