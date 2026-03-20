import { Directive, input, model } from '@angular/core';
import { uniqueId } from '@aspect-ui/angular/utils';
import { DRAWER_CONTEXT, DrawerContext, DrawerSide } from '../models/drawer-context';

@Directive({
  selector: '[aspectDrawerRoot]',
  standalone: true,
  providers: [
    {
      provide: DRAWER_CONTEXT,
      useExisting: AspectDrawerRoot,
    },
  ],
})
export class AspectDrawerRoot implements DrawerContext {
  readonly open = model(false);
  readonly sideInput = input<DrawerSide>('right', { alias: 'side' });

  private readonly id = uniqueId('aspect-drawer');
  readonly titleId = `${this.id}-title`;
  readonly descriptionId = `${this.id}-desc`;
  readonly contentId = `${this.id}-content`;
  triggerElement: HTMLElement | null = null;

  get side(): DrawerSide {
    return this.sideInput();
  }
}
