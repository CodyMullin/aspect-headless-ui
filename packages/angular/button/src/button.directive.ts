import { Directive, input, computed } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';

@Directive({
  selector: '[aspectButton]',
  standalone: true,
  host: {
    '[attr.role]': 'hostRole()',
    '[attr.tabindex]': 'hostTabindex()',
    '[attr.aria-disabled]': 'isDisabledOrLoading() || null',
    '[attr.data-disabled]': 'disabled() ? "" : null',
    '[attr.data-loading]': 'loading() ? "" : null',
    '(click)': 'handleClick($event)',
    '(keydown)': 'handleKeydown($event)',
  },
})
export class AspectButton {
  private readonly el = injectElementRef();

  readonly disabled = input(false);
  readonly loading = input(false);

  protected readonly isDisabledOrLoading = computed(
    () => this.disabled() || this.loading()
  );

  protected readonly hostRole = computed(() => {
    const tag = this.el.nativeElement.tagName.toLowerCase();
    return tag === 'button' ? null : 'button';
  });

  protected readonly hostTabindex = computed(() => {
    const tag = this.el.nativeElement.tagName.toLowerCase();
    return tag === 'button' ? null : '0';
  });

  protected handleClick(event: Event): void {
    if (this.isDisabledOrLoading()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }

  protected handleKeydown(event: KeyboardEvent): void {
    if (this.isDisabledOrLoading()) return;

    const tag = this.el.nativeElement.tagName.toLowerCase();
    if (tag !== 'button' && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      this.el.nativeElement.click();
    }
  }
}
