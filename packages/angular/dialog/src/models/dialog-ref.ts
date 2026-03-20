import { InjectionToken } from '@angular/core';
import { Subject, Observable } from 'rxjs';

export const DIALOG_REF = new InjectionToken<DialogRef>('AspectDialogRef');

export class DialogRef<R = unknown> {
  private readonly _beforeOpen = new Subject<void>();
  private readonly _afterOpen = new Subject<void>();
  private readonly _beforeClose = new Subject<R | undefined>();
  private readonly _afterClose = new Subject<R | undefined>();

  readonly beforeOpen: Observable<void> = this._beforeOpen.asObservable();
  readonly afterOpen: Observable<void> = this._afterOpen.asObservable();
  readonly beforeClose: Observable<R | undefined> = this._beforeClose.asObservable();
  readonly afterClose: Observable<R | undefined> = this._afterClose.asObservable();

  private _result: R | undefined;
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

  close(result?: R): void {
    if (this._closed) return;
    this._result = result;
    this._beforeClose.next(result);
    this._beforeClose.complete();
    this._onClose?.(result);
  }

  /** @internal */
  emitAfterClose(): void {
    this._closed = true;
    this._afterClose.next(this._result);
    this._afterClose.complete();
  }

  /** @internal */
  _onClose: ((result: R | undefined) => void) | null = null;
}
