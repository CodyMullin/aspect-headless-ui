import { Component } from '@angular/core';
import { AspectSeparator } from '@aspect-ui/angular/separator';

@Component({
  selector: 'app-separator-page',
  standalone: true,
  imports: [AspectSeparator],
  template: `
    <h1>Separator</h1>
    <p>Visually and semantically separates content. Maps to <code>role="separator"</code> with orientation support.</p>

    <h2>Horizontal</h2>
    <section class="demo">
      <p>Content above</p>
      <div aspectSeparator></div>
      <p>Content below</p>
    </section>

    <h2>Vertical</h2>
    <section class="demo row" style="height:48px">
      <span>Left</span>
      <div aspectSeparator orientation="vertical"></div>
      <span>Right</span>
    </section>

    <h2>Decorative</h2>
    <section class="demo">
      <p>Above a decorative divider (no ARIA role)</p>
      <div aspectSeparator [decorative]="true"></div>
      <p>Below</p>
    </section>

    <h2>Usage</h2>
    <pre><code>&lt;!-- Horizontal (default) --&gt;
&lt;div aspectSeparator&gt;&lt;/div&gt;

&lt;!-- Vertical --&gt;
&lt;div aspectSeparator orientation="vertical"&gt;&lt;/div&gt;

&lt;!-- Decorative (role="none") --&gt;
&lt;div aspectSeparator [decorative]="true"&gt;&lt;/div&gt;</code></pre>
  `,
})
export default class SeparatorPageComponent {}
