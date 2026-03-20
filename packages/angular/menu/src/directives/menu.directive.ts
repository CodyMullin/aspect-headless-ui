import { Directive, input, signal } from '@angular/core';
import { uniqueId } from '@aspect-ui/angular/utils';
import { MENU_CONTEXT, MenuContext, MenuItemEntry } from '../models/menu-context';
import type { Placement } from '@floating-ui/dom';

@Directive({
  selector: '[aspectMenu]',
  standalone: true,
  providers: [
    { provide: MENU_CONTEXT, useExisting: AspectMenu },
  ],
})
export class AspectMenu implements MenuContext {
  readonly open = signal(false);
  readonly activeId = signal<string | null>(null);
  readonly placement = input<Placement>('bottom-start');

  readonly menuId = uniqueId('aspect-menu');
  triggerElement: HTMLElement | null = null;

  private items = new Map<string, MenuItemEntry>();

  registerItem(item: MenuItemEntry): void {
    this.items.set(item.id, item);
  }

  unregisterItem(id: string): void {
    this.items.delete(id);
  }

  getItems(): MenuItemEntry[] {
    return Array.from(this.items.values());
  }

  close(): void {
    this.open.set(false);
    this.activeId.set(null);
  }
}
