import { InjectionToken } from '@angular/core';
import { Subject, Observable } from 'rxjs';

export const ALERT_DIALOG_REF = new InjectionToken<AlertDialogRef>('AspectAlertDialogRef');

export class AlertDialogRef<R = unknown> {
  private readonly _beforeOpen = new Subject<void>();
  private readonly _afterOpen = new Subject<void>();
  private readonly _beforeClose = new Subject<{ role: 'action' | 'cancel'; result: R | undefined }>();
  private readonly _afterClose = new Subject<{ role: 'action' | 'cancel'; result: R | undefined }>();

  readonly beforeOpen: Observable<void> = this._beforeOpen.asObservable();
  readonly afterOpen: Observable<void> = this._afterOpen.asObservable();
  readonly beforeClose: Observable<{ role: 'action' | 'cancel'; result: R | undefined }> = this._beforeClose.asObservable();
  readonly afterClose: Observable<{ role: 'action' | 'cancel'; result: R | undefined }> = this._afterClose.asObservable();

  private _outcome: { role: 'action' | 'cancel'; result: R | undefined } | null = null;
  private _closed = false;

  /** @internal */
  emitBeforeOpen(): void {
    this._beforeOpen.next();
    this._beforeOpen.complete();
  }

  /** @internal */
  emitAfterOpen(): void {
    this._afterOpen.next();
    this._afterOpen.complete();
  }

  action(result?: R): void {
    if (this._closed) return;
    this._outcome = { role: 'action', result };
    this._beforeClose.next(this._outcome);
    this._beforeClose.complete();
    this._onClose?.(this._outcome);
  }

  cancel(result?: R): void {
    if (this._closed) return;
    this._outcome = { role: 'cancel', result };
    this._beforeClose.next(this._outcome);
    this._beforeClose.complete();
    this._onClose?.(this._outcome);
  }

  /** @internal */
  emitAfterClose(): void {
    this._closed = true;
    this._afterClose.next(this._outcome!);
    this._afterClose.complete();
  }

  /** @internal */
  _onClose: ((outcome: { role: 'action' | 'cancel'; result: R | undefined }) => void) | null = null;
}
