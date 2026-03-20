import { inject, Injectable } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class ScrollLock {
  private readonly document = inject(DOCUMENT);
  private lockCount = 0;
  private originalOverflow = '';

  lock(): void {
    if (this.lockCount === 0) {
      this.originalOverflow = this.document.body.style.overflow;
      this.document.body.style.overflow = 'hidden';
    }
    this.lockCount++;
  }

  unlock(): void {
    this.lockCount--;
    if (this.lockCount <= 0) {
      this.lockCount = 0;
      this.document.body.style.overflow = this.originalOverflow;
    }
  }
}
