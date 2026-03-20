import { computed, Directive, inject, OnInit, OnDestroy } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { uniqueId } from '@aspect-ui/angular/utils';
import { ROVING_FOCUS_CONTEXT } from '../models/roving-focus-context';

@Directive({
  selector: '[aspectRovingFocusItem]',
  standalone: true,
  host: {
    '[attr.tabindex]': 'tabindex()',
    '[attr.data-active]': 'isActive() ? "" : null',
  },
})
export class AspectRovingFocusItem implements OnInit, OnDestroy {
  private readonly el = injectElementRef();
  private readonly context = inject(ROVING_FOCUS_CONTEXT);
  readonly itemId = uniqueId('aspect-roving');

  protected readonly isActive = computed(() => this.context.activeId() === this.itemId);
  protected readonly tabindex = computed(() => (this.isActive() ? '0' : '-1'));

  ngOnInit(): void {
    this.context.register(this.itemId, this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.context.unregister(this.itemId);
  }
}
