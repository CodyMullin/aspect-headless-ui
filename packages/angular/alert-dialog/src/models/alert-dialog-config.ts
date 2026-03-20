export interface AlertDialogConfig<D = unknown> {
  /** Data to inject into the component via ALERT_DIALOG_DATA token */
  data?: D;
  /** CSS class(es) to add to the dialog container */
  panelClass?: string | string[];
}
