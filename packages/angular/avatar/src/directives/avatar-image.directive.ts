import { computed, Directive, inject, OnInit, DestroyRef } from '@angular/core';
import { injectElementRef } from '@aspect-ui/angular/internal';
import { AVATAR_CONTEXT } from '../models/avatar-context';

@Directive({
  selector: 'img[aspectAvatarImage]',
  standalone: true,
  host: {
    '[style.display]': 'isVisible() ? null : "none"',
    '(load)': 'onLoad()',
    '(error)': 'onError()',
  },
})
export class AspectAvatarImage implements OnInit {
  private readonly el = injectElementRef<HTMLImageElement>();
  private readonly context = inject(AVATAR_CONTEXT);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly isVisible = computed(() => this.context.status() === 'loaded');

  ngOnInit(): void {
    const img = this.el.nativeElement;
    if (img.complete && img.naturalWidth > 0) {
      this.context.status.set('loaded');
    } else {
      this.context.status.set('loading');
    }
  }

  protected onLoad(): void {
    this.context.status.set('loaded');
  }

  protected onError(): void {
    this.context.status.set('error');
  }
}
