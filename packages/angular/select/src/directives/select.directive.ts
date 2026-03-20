import { Directive, model } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import { uniqueId, provideValueAccessor } from '@aspect-ui/angular/utils';
import { SELECT_CONTEXT, SelectContext, SelectItemEntry } from '../models/select-context';
import { signal } from '@angular/core';

@Directive({
  selector: '[aspectSelect]',
  standalone: true,
  providers: [
    provideValueAccessor(AspectSelect),
    {
      provide: SELECT_CONTEXT,
      useExisting: AspectSelect,
    },
  ],
})
export class AspectSelect implements ControlValueAccessor, SelectContext {
  readonly open = signal(false);
  readonly value = model('');
  readonly activeValue = signal<string | null>(null);

  private readonly id = uniqueId('aspect-select');
  readonly contentId = `${this.id}-content`;
  readonly triggerId = `${this.id}-trigger`;
  triggerElement: HTMLElement | null = null;

  private items = new Map<string, SelectItemEntry>();
  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  select(val: string): void {
    this.value.set(val);
    this.open.set(false);
    this.onChange(val);
    this.onTouched();
  }

  registerItem(item: SelectItemEntry): void {
    this.items.set(item.value, item);
  }

  unregisterItem(value: string): void {
    this.items.delete(value);
  }

  getItems(): SelectItemEntry[] {
    return Array.from(this.items.values());
  }

  getLabel(value: string): string {
    return this.items.get(value)?.label ?? value;
  }

  writeValue(value: string): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
}
