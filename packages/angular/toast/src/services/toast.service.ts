import { Injectable, signal } from '@angular/core';
import { uniqueId } from '@aspect-ui/angular/utils';
import { Toast, ToastOptions, ToastType } from '../models/toast-config';

const EXIT_ANIMATION_DURATION = 400;

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toasts = signal<Toast[]>([]);

  private defaultDuration = 4000;

  /** @internal Called by toaster to sync its duration input. */
  _setDefaultDuration(duration: number): void {
    this.defaultDuration = duration;
  }

  show(message: string, options?: ToastOptions): string {
    return this.add(message, { ...options, type: options?.type ?? 'default' });
  }

  success(message: string, options?: Omit<ToastOptions, 'type'>): string {
    return this.add(message, { ...options, type: 'success' });
  }

  error(message: string, options?: Omit<ToastOptions, 'type'>): string {
    return this.add(message, { ...options, type: 'error' });
  }

  warning(message: string, options?: Omit<ToastOptions, 'type'>): string {
    return this.add(message, { ...options, type: 'warning' });
  }

  info(message: string, options?: Omit<ToastOptions, 'type'>): string {
    return this.add(message, { ...options, type: 'info' });
  }

  loading(message: string, options?: Omit<ToastOptions, 'type'>): string {
    return this.add(message, { ...options, type: 'loading', duration: 0 });
  }

  dismiss(id: string): void {
    this.toasts.update((toasts) =>
      toasts.map((t) => (t.id === id ? { ...t, removing: true } : t)),
    );
    setTimeout(() => {
      this.toasts.update((toasts) => toasts.filter((t) => t.id !== id));
    }, EXIT_ANIMATION_DURATION);
  }

  dismissAll(): void {
    this.toasts.update((toasts) => toasts.map((t) => ({ ...t, removing: true })));
    setTimeout(() => {
      this.toasts.set([]);
    }, EXIT_ANIMATION_DURATION);
  }

  private add(message: string, options: ToastOptions): string {
    const id = uniqueId('aspect-toast');
    const toast: Toast = {
      id,
      type: options.type ?? 'default',
      message,
      description: options.description,
      duration: options.duration ?? this.defaultDuration,
      dismissible: options.dismissible ?? true,
      createdAt: Date.now(),
      height: 0,
      removing: false,
    };
    this.toasts.update((toasts) => [toast, ...toasts]);
    return id;
  }
}
