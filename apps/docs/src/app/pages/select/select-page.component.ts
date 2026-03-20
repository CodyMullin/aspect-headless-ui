import { Component, signal } from '@angular/core';
import {
  AspectSelect, AspectSelectTrigger, AspectSelectValue,
  AspectSelectContent, AspectSelectItem,
} from '@aspect-ui/angular/select';

@Component({
  selector: 'app-select-page',
  standalone: true,
  imports: [AspectSelect, AspectSelectTrigger, AspectSelectValue, AspectSelectContent, AspectSelectItem],
  template: `
    <h1>Select</h1>
    <p>Dropdown selection with portal positioning, keyboard navigation, and typeahead.</p>

    <h2>Basic</h2>
    <section class="demo">
      <div aspectSelect [(value)]="fruit">
        <button aspectSelectTrigger>
          <span aspectSelectValue placeholder="Pick a fruit"></span> &#9662;
        </button>
        <ng-template aspectSelectContent>
          <div aspectSelectItem value="apple" label="Apple">Apple</div>
          <div aspectSelectItem value="banana" label="Banana">Banana</div>
          <div aspectSelectItem value="cherry" label="Cherry">Cherry</div>
          <div aspectSelectItem value="mango" label="Mango">Mango</div>
        </ng-template>
      </div>
      <p>Selected: {{ fruit() || '(none)' }}</p>
    </section>

    <h2>With Default Value</h2>
    <section class="demo">
      <div aspectSelect [(value)]="country">
        <button aspectSelectTrigger>
          <span aspectSelectValue placeholder="Country"></span> &#9662;
        </button>
        <ng-template aspectSelectContent>
          <div aspectSelectItem value="us" label="United States">United States</div>
          <div aspectSelectItem value="uk" label="United Kingdom">United Kingdom</div>
          <div aspectSelectItem value="ca" label="Canada">Canada</div>
          <div aspectSelectItem value="au" label="Australia">Australia</div>
          <div aspectSelectItem value="de" label="Germany">Germany</div>
        </ng-template>
      </div>
      <p>Country: {{ country() }}</p>
    </section>

    <h2>With Disabled Items</h2>
    <section class="demo">
      <div aspectSelect [(value)]="size">
        <button aspectSelectTrigger>
          <span aspectSelectValue placeholder="Size"></span> &#9662;
        </button>
        <ng-template aspectSelectContent>
          <div aspectSelectItem value="xs" label="XS">XS</div>
          <div aspectSelectItem value="s" label="S">S</div>
          <div aspectSelectItem value="m" label="M">M</div>
          <div aspectSelectItem value="l" label="L">L</div>
          <div aspectSelectItem value="xl" label="XL" [disabled]="true">XL (sold out)</div>
        </ng-template>
      </div>
    </section>

    <h2>Usage</h2>
    <pre><code>&lt;div aspectSelect [(value)]="selected"&gt;
  &lt;button aspectSelectTrigger&gt;
    &lt;span aspectSelectValue placeholder="Choose..."&gt;&lt;/span&gt;
  &lt;/button&gt;
  &lt;ng-template aspectSelectContent&gt;
    &lt;div aspectSelectItem value="a" label="Option A"&gt;Option A&lt;/div&gt;
    &lt;div aspectSelectItem value="b" label="Option B"&gt;Option B&lt;/div&gt;
  &lt;/ng-template&gt;
&lt;/div&gt;</code></pre>
  `,
})
export default class SelectPageComponent {
  fruit = signal('');
  country = signal('us');
  size = signal('');
}
