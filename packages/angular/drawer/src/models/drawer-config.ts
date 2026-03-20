import { DrawerSide } from './drawer-context';

export interface DrawerConfig<D = unknown> {
  /** Data to inject into the component via DRAWER_DATA token */
  data?: D;
  /** Which edge the drawer slides in from (default: 'right') */
  side?: DrawerSide;
  /** Whether clicking the overlay closes the drawer (default: true) */
  closeOnOverlayClick?: boolean;
  /** Whether pressing Escape closes the drawer (default: true) */
  closeOnEscape?: boolean;
  /** CSS class(es) to add to the drawer container */
  panelClass?: string | string[];
}
