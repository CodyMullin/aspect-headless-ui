import { InjectionToken, WritableSignal } from '@angular/core';

export type DrawerSide = 'left' | 'right' | 'top' | 'bottom';

export interface DrawerContext {
  readonly open: WritableSignal<boolean>;
  readonly side: DrawerSide;
  readonly titleId: string;
  readonly descriptionId: string;
  readonly contentId: string;
  triggerElement: HTMLElement | null;
}

export const DRAWER_CONTEXT = new InjectionToken<DrawerContext>('AspectDrawerContext');
