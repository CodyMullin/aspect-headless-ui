import { InjectionToken, WritableSignal } from '@angular/core';

export interface DialogContext {
  readonly open: WritableSignal<boolean>;
  readonly titleId: string;
  readonly descriptionId: string;
  readonly contentId: string;
  triggerElement: HTMLElement | null;
}

export const DIALOG_CONTEXT = new InjectionToken<DialogContext>('AspectDialogContext');
