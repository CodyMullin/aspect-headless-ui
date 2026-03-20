import {
  computed,
  Directive,
  inject,
  input,
  OnInit,
  OnDestroy,
} from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { SELECT_CONTEXT } from '../models/select-context';

@Directive({
  selector: '[aspectSelectItem]',
  standalone: true,
  host: {
    'role': 'option',
    '[attr.aria-selected]': 'isSelected()',
    '[attr.data-selected]': 'isSelected() ? "" : null',
    '[attr.data-active]': 'isActive() ? "" : null',
    '[attr.data-disabled]': 'disabled() ? "" : null',
    '[attr.aria-disabled]': 'disabled() || null',
    '[attr.tabindex]': 'isActive() ? "0" : "-1"',
    '(click)': 'selectItem()',
    '(pointerenter)': 'activateItem()',
  },
})
export class AspectSelectItem implements OnInit, OnDestroy {
  private readonly el = injectElementRef();
  private readonly context = inject(SELECT_CONTEXT);

  readonly value = input.required<string>();
  readonly label = input('');
  readonly disabled = input(false);

  protected readonly isSelected = computed(
    () => this.context.value() === this.value()
  );
  protected readonly isActive = computed(
    () => this.context.activeValue() === this.value()
  );

  ngOnInit(): void {
    this.context.registerItem({
      value: this.value(),
      label: this.label() || this.el.nativeElement.textContent?.trim() || this.value(),
      element: this.el.nativeElement,
      disabled: this.disabled(),
    });
  }

  ngOnDestroy(): void {
    this.context.unregisterItem(this.value());
  }

  protected selectItem(): void {
    if (this.disabled()) return;
    this.context.select(this.value());
  }

  protected activateItem(): void {
    if (this.disabled()) return;
    this.context.activeValue.set(this.value());
  }
}
