import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FocusTrapStack {
  private stack: HTMLElement[] = [];

  push(element: HTMLElement): void {
    this.stack.push(element);
  }

  pop(element: HTMLElement): void {
    const idx = this.stack.lastIndexOf(element);
    if (idx !== -1) {
      this.stack.splice(idx, 1);
    }
  }

  isTop(element: HTMLElement): boolean {
    return this.stack.length > 0 && this.stack[this.stack.length - 1] === element;
  }
}
