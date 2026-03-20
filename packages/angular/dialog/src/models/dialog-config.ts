export interface DialogConfig<D = unknown> {
  /** Data to inject into the component via DIALOG_DATA token */
  data?: D;
  /** Whether clicking the overlay closes the dialog (default: true) */
  closeOnOverlayClick?: boolean;
  /** Whether pressing Escape closes the dialog (default: true) */
  closeOnEscape?: boolean;
  /** CSS class(es) to add to the dialog container */
  panelClass?: string | string[];
}

export const DIALOG_DATA = Symbol('AspectDialogData');
