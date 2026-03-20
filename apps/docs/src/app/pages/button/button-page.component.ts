import { Component, signal } from '@angular/core';
import { AspectButton } from '@aspect-ui/angular/button';

@Component({
  selector: 'app-button-page',
  standalone: true,
  imports: [AspectButton],
  template: `
    <h1>Button</h1>
    <p>Accessible button primitive. Adds <code>role="button"</code> and keyboard support to non-button elements.</p>

    <h2>Native Button</h2>
    <section class="demo row">
      <button aspectButton (click)="count.set(count() + 1)">Clicked {{ count() }} times</button>
    </section>

    <h2>Disabled</h2>
    <section class="demo row">
      <button aspectButton [disabled]="true">Can't click me</button>
    </section>

    <h2>Loading</h2>
    <section class="demo row">
      <button aspectButton [loading]="isLoading()" (click)="simulateLoad()">
        {{ isLoading() ? 'Loading...' : 'Save' }}
      </button>
    </section>

    <h2>Non-button element</h2>
    <section class="demo row">
      <span aspectButton (click)="count.set(count() + 1)">Span as button</span>
      <div aspectButton (click)="count.set(count() + 1)">Div as button</div>
      <a aspectButton (click)="count.set(count() + 1)">Anchor as button</a>
    </section>

    <h2>Usage</h2>
    <pre><code>&lt;button aspectButton [disabled]="false" [loading]="false"&gt;
  Click me
&lt;/button&gt;

&lt;!-- Works on any element --&gt;
&lt;span aspectButton&gt;I'm a button too&lt;/span&gt;</code></pre>
  `,
})
export default class ButtonPageComponent {
  count = signal(0);
  isLoading = signal(false);

  simulateLoad(): void {
    this.isLoading.set(true);
    setTimeout(() => this.isLoading.set(false), 1500);
  }
}
