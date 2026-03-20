import {
  computePosition,
  flip,
  offset,
  shift,
  autoUpdate,
  type Placement,
} from '@floating-ui/dom';

export interface OverlayPositionConfig {
  placement?: Placement;
  offset?: number;
}

export function createOverlayPosition(
  reference: HTMLElement,
  floating: HTMLElement,
  config: OverlayPositionConfig = {}
): () => void {
  // Ensure the floating element is positioned correctly for computePosition
  Object.assign(floating.style, {
    position: 'fixed',
    top: '0',
    left: '0',
  });

  const cleanup = autoUpdate(reference, floating, () => {
    computePosition(reference, floating, {
      placement: config.placement ?? 'bottom',
      strategy: 'fixed',
      middleware: [
        offset(config.offset ?? 4),
        flip(),
        shift({ padding: 8 }),
      ],
    }).then(({ x, y }) => {
      Object.assign(floating.style, {
        left: `${x}px`,
        top: `${y}px`,
      });
    });
  });

  return cleanup;
}
