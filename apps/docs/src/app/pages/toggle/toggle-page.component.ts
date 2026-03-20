import { Component, signal } from '@angular/core';
import { AspectToggle } from '@aspect-ui/angular/toggle';

@Component({
  selector: 'app-toggle-page',
  standalone: true,
  imports: [AspectToggle],
  template: `
    <h1>Toggle</h1>
    <p>A pressed/unpressed toggle button with two-way binding via <code>[(pressed)]</code>.</p>

    <h2>Basic</h2>
    <section class="demo row">
      <button aspectToggle [(pressed)]="isBold">
        <strong>B</strong>
      </button>
      <button aspectToggle [(pressed)]="isItalic">
        <em>I</em>
      </button>
      <button aspectToggle [(pressed)]="isUnderline">
        <u>U</u>
      </button>
    </section>
    <p>Bold: {{ isBold() }}, Italic: {{ isItalic() }}, Underline: {{ isUnderline() }}</p>

    <h2>Disabled</h2>
    <section class="demo row">
      <button aspectToggle [pressed]="true" [disabled]="true">Locked ON</button>
      <button aspectToggle [pressed]="false" [disabled]="true">Locked OFF</button>
    </section>

    <h2>Usage</h2>
    <pre><code>&lt;button aspectToggle [(pressed)]="isActive"&gt;
  Toggle me
&lt;/button&gt;</code></pre>
  `,
})
export default class TogglePageComponent {
  isBold = signal(false);
  isItalic = signal(false);
  isUnderline = signal(false);
}
