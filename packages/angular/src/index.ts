// Internal utilities
export { injectElementRef, injectPlatform, injectDisposables } from '@aspect-ui/angular/internal';
export type { Platform, Disposables } from '@aspect-ui/angular/internal';

// Shared utilities
export { uniqueId, coerceBooleanAttribute, provideValueAccessor } from '@aspect-ui/angular/utils';

// Interaction primitives
export { useHover, usePress, useFocusVisible, useFocus } from '@aspect-ui/angular/interactions';

// Focus trap
export { AspectFocusTrap, FocusTrapStack } from '@aspect-ui/angular/focus-trap';

// Roving focus
export { AspectRovingFocusGroup, AspectRovingFocusItem } from '@aspect-ui/angular/roving-focus';
export type { RovingFocusContext } from '@aspect-ui/angular/roving-focus';

// Portal
export { AspectPortal, ScrollLock, createOverlayPosition } from '@aspect-ui/angular/portal';
export type { OverlayPositionConfig } from '@aspect-ui/angular/portal';

// Avatar
export { AspectAvatarGroup, AspectAvatarRoot, AspectAvatarImage, AspectAvatarFallback } from '@aspect-ui/angular/avatar';
export type { AvatarContext, AvatarStatus } from '@aspect-ui/angular/avatar';

// Button
export { AspectButton } from '@aspect-ui/angular/button';

// Toggle
export { AspectToggle } from '@aspect-ui/angular/toggle';

// Checkbox
export { AspectCheckbox, AspectCheckboxIndicator } from '@aspect-ui/angular/checkbox';
export type { CheckboxContext } from '@aspect-ui/angular/checkbox';

// Switch
export { AspectSwitch, AspectSwitchThumb } from '@aspect-ui/angular/switch';
export type { SwitchContext } from '@aspect-ui/angular/switch';

// Radio Group
export { AspectRadioGroup, AspectRadioItem, AspectRadioIndicator } from '@aspect-ui/angular/radio-group';
export type { RadioGroupContext } from '@aspect-ui/angular/radio-group';

// Form Field
export { AspectFormField, AspectLabel, AspectFormControl, AspectDescription, AspectError } from '@aspect-ui/angular/form-field';
export type { FormFieldContext } from '@aspect-ui/angular/form-field';

// Input
export { AspectInput } from '@aspect-ui/angular/input';

// Select
export { AspectSelect, AspectSelectTrigger, AspectSelectValue, AspectSelectContent, AspectSelectItem } from '@aspect-ui/angular/select';
export type { SelectContext } from '@aspect-ui/angular/select';

// Dialog
export {
  AspectDialogRoot,
  AspectDialogTrigger,
  AspectDialogPortal,
  AspectDialogOverlay,
  AspectDialogContent,
  AspectDialogTitle,
  AspectDialogDescription,
  AspectDialogClose,
} from '@aspect-ui/angular/dialog';
export type { DialogContext, DialogConfig } from '@aspect-ui/angular/dialog';
export { DialogService, DIALOG_DATA, DialogRef, DIALOG_REF } from '@aspect-ui/angular/dialog';

// Tooltip
export { AspectTooltip, AspectTooltipTrigger, AspectTooltipContent } from '@aspect-ui/angular/tooltip';
export type { TooltipContext } from '@aspect-ui/angular/tooltip';

// Separator
export { AspectSeparator } from '@aspect-ui/angular/separator';

// Slider
export { AspectSlider, AspectSliderTrack, AspectSliderRange, AspectSliderThumb } from '@aspect-ui/angular/slider';
export type { SliderContext } from '@aspect-ui/angular/slider';

// Alert Dialog
export {
  AspectAlertDialog,
  AspectAlertDialogTrigger,
  AspectAlertDialogPortal,
  AspectAlertDialogOverlay,
  AspectAlertDialogContent,
  AspectAlertDialogTitle,
  AspectAlertDialogDescription,
  AspectAlertDialogAction,
  AspectAlertDialogCancel,
} from '@aspect-ui/angular/alert-dialog';
export type { AlertDialogContext, AlertDialogConfig } from '@aspect-ui/angular/alert-dialog';
export { AlertDialogService, ALERT_DIALOG_DATA, AlertDialogRef, ALERT_DIALOG_REF } from '@aspect-ui/angular/alert-dialog';

// Popover
export { AspectPopover, AspectPopoverTrigger, AspectPopoverContent, AspectPopoverClose } from '@aspect-ui/angular/popover';
export type { PopoverContext } from '@aspect-ui/angular/popover';

// Color Picker
export {
  AspectColorPicker, AspectColorSwatch, AspectColorSwatchItem,
  AspectColorWheel, AspectColorArea, AspectColorAreaThumb,
  AspectColorChannelSlider, AspectColorChannelSliderTrack, AspectColorChannelSliderThumb,
  AspectColorInput, AspectColorPreview,
  hslToRgb, rgbToHsl, rgbToHex, hexToRgb, hexToHsl, hslToHex, hslToCss,
} from '@aspect-ui/angular/color-picker';
export type { ColorPickerContext, ColorChannel, HSL, RGB } from '@aspect-ui/angular/color-picker';

// Menu
export {
  AspectMenu, AspectMenuTrigger, AspectMenuContent,
  AspectMenuItem, AspectMenuSeparator, AspectMenuLabel,
} from '@aspect-ui/angular/menu';
export type { MenuContext, MenuItemEntry } from '@aspect-ui/angular/menu';

// Toast
export { AspectToaster, AspectToastClose, AspectToastTemplate, ToastService, TOAST_ID } from '@aspect-ui/angular/toast';
export type { Toast, ToastOptions, ToastPosition, ToastType } from '@aspect-ui/angular/toast';

// Banner
export { AspectBanner, AspectBannerClose } from '@aspect-ui/angular/banner';
export type { BannerContext, BannerVariant } from '@aspect-ui/angular/banner';

// Drawer
export {
  AspectDrawerRoot,
  AspectDrawerTrigger,
  AspectDrawerPortal,
  AspectDrawerOverlay,
  AspectDrawerContent,
  AspectDrawerTitle,
  AspectDrawerDescription,
  AspectDrawerClose,
} from '@aspect-ui/angular/drawer';
export type { DrawerContext, DrawerConfig, DrawerSide } from '@aspect-ui/angular/drawer';
export { DrawerService, DRAWER_DATA, DrawerRef, DRAWER_REF } from '@aspect-ui/angular/drawer';

// Meter
export { AspectMeter, AspectMeterTrack, AspectMeterIndicator } from '@aspect-ui/angular/meter';
export type { MeterContext, MeterState } from '@aspect-ui/angular/meter';
