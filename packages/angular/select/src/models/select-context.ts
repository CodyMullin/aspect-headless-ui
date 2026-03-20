import { InjectionToken, Signal, WritableSignal } from '@angular/core';

export interface SelectItemEntry {
  value: string;
  label: string;
  element: HTMLElement;
  disabled: boolean;
}

export interface SelectContext {
  readonly open: WritableSignal<boolean>;
  readonly value: WritableSignal<string>;
  readonly activeValue: WritableSignal<string | null>;
  readonly contentId: string;
  readonly triggerId: string;
  triggerElement: HTMLElement | null;
  select(value: string): void;
  registerItem(item: SelectItemEntry): void;
  unregisterItem(value: string): void;
  getItems(): SelectItemEntry[];
  getLabel(value: string): string;
}

export const SELECT_CONTEXT = new InjectionToken<SelectContext>('AspectSelectContext');
