import { InjectionToken } from '@angular/core';

export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export type ToastType = 'default' | 'success' | 'error' | 'warning' | 'info' | 'loading';

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  description?: string;
  duration: number;
  dismissible: boolean;
  createdAt: number;
  height: number;
  removing: boolean;
}

export interface ToastOptions {
  type?: ToastType;
  description?: string;
  duration?: number;
  dismissible?: boolean;
}

export const TOAST_ID = new InjectionToken<string>('AspectToastId');
