import { InjectionToken, WritableSignal } from '@angular/core';
import type { Placement } from '@floating-ui/dom';

export interface MenuItemEntry {
  id: string;
  element: HTMLElement;
  disabled: boolean;
}

export interface MenuContext {
  readonly open: WritableSignal<boolean>;
  readonly menuId: string;
  readonly activeId: WritableSignal<string | null>;
  readonly placement: () => Placement;
  triggerElement: HTMLElement | null;
  registerItem(item: MenuItemEntry): void;
  unregisterItem(id: string): void;
  getItems(): MenuItemEntry[];
  close(): void;
}

export const MENU_CONTEXT = new InjectionToken<MenuContext>('AspectMenuContext');
