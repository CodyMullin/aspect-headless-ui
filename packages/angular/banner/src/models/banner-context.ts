import { InjectionToken, Signal } from '@angular/core';

export type BannerVariant = 'info' | 'warning' | 'error' | 'success';

export interface BannerContext {
  readonly open: Signal<boolean>;
  dismiss(): void;
}

export const BANNER_CONTEXT = new InjectionToken<BannerContext>('AspectBannerContext');
