import { InjectionToken, WritableSignal } from '@angular/core';

export interface AlertDialogContext {
  readonly open: WritableSignal<boolean>;
  readonly titleId: string;
  readonly descriptionId: string;
  readonly contentId: string;
  triggerElement: HTMLElement | null;
  close(): void;
}

export const ALERT_DIALOG_CONTEXT = new InjectionToken<AlertDialogContext>('AspectAlertDialogContext');
