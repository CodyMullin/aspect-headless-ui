import { Directive, inject } from '@angular/core';
import { TOAST_ID } from '../models/toast-config';
import { ToastService } from '../services/toast.service';

@Directive({
  selector: '[aspectToastClose]',
  standalone: true,
  host: {
    '(click)': 'dismiss()',
  },
})
export class AspectToastClose {
  private readonly toastService = inject(ToastService);
  private readonly toastId = inject(TOAST_ID);

  protected dismiss(): void {
    this.toastService.dismiss(this.toastId);
  }
}
