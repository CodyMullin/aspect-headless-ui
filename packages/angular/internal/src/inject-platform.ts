import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';

export interface Platform {
  isBrowser: boolean;
  isServer: boolean;
}

export function injectPlatform(): Platform {
  const platformId = inject(PLATFORM_ID);
  const isBrowser = isPlatformBrowser(platformId);
  return { isBrowser, isServer: !isBrowser };
}
