import { Component, signal } from '@angular/core';
import { AspectRadioGroup, AspectRadioItem, AspectRadioIndicator } from '@aspect-ui/angular/radio-group';

@Component({
  selector: 'app-radio-group-page',
  standalone: true,
  imports: [AspectRadioGroup, AspectRadioItem, AspectRadioIndicator],
  template: `
    <h1>Radio Group</h1>
    <p>Single-selection group with roving tabindex and arrow-key navigation. Supports both circle and button styles.</p>

    <h2>Circle Style</h2>
    <section class="demo">
      <div aspectRadioGroup [(value)]="color" orientation="vertical" style="display:flex;flex-direction:column;gap:0.5rem">
        <div class="radio-field">
          <button aspectRadioItem value="red">
            <span aspectRadioIndicator></span>
          </button>
          <label>Red</label>
        </div>
        <div class="radio-field">
          <button aspectRadioItem value="green">
            <span aspectRadioIndicator></span>
          </button>
          <label>Green</label>
        </div>
        <div class="radio-field">
          <button aspectRadioItem value="blue">
            <span aspectRadioIndicator></span>
          </button>
          <label>Blue</label>
        </div>
      </div>
      <p>Selected: {{ color() }}</p>
    </section>

    <h2>Button Style</h2>
    <section class="demo">
      <div aspectRadioGroup [(value)]="plan" orientation="horizontal">
        <span aspectRadioItem value="free">Free</span>
        <span aspectRadioItem value="pro">Pro — $9/mo</span>
        <span aspectRadioItem value="enterprise">Enterprise</span>
      </div>
      <p>Plan: {{ plan() }}</p>
    </section>

    <h2>Vertical Buttons</h2>
    <section class="demo">
      <div aspectRadioGroup [(value)]="size" orientation="vertical" style="display:flex;flex-direction:column;gap:0.25rem">
        <span aspectRadioItem value="sm">Small</span>
        <span aspectRadioItem value="md">Medium</span>
        <span aspectRadioItem value="lg">Large</span>
      </div>
      <p>Size: {{ size() }}</p>
    </section>

    <h2>Circle Style — Horizontal</h2>
    <section class="demo">
      <div aspectRadioGroup [(value)]="priority" orientation="horizontal" style="display:flex;gap:1rem">
        <div class="radio-field">
          <button aspectRadioItem value="low">
            <span aspectRadioIndicator></span>
          </button>
          <label>Low</label>
        </div>
        <div class="radio-field">
          <button aspectRadioItem value="medium">
            <span aspectRadioIndicator></span>
          </button>
          <label>Medium</label>
        </div>
        <div class="radio-field">
          <button aspectRadioItem value="high">
            <span aspectRadioIndicator></span>
          </button>
          <label>High</label>
        </div>
      </div>
      <p>Priority: {{ priority() }}</p>
    </section>

    <h2>Disabled</h2>
    <section class="demo">
      <div aspectRadioGroup [value]="'locked'" [disabled]="true" orientation="horizontal">
        <span aspectRadioItem value="a">Option A</span>
        <span aspectRadioItem value="locked">Locked</span>
        <span aspectRadioItem value="c">Option C</span>
      </div>
    </section>

    <h2>Usage</h2>
    <pre><code>&lt;!-- Circle style --&gt;
&lt;div aspectRadioGroup [(value)]="selected"&gt;
  &lt;div class="radio-field"&gt;
    &lt;button aspectRadioItem value="a"&gt;
      &lt;span aspectRadioIndicator&gt;&lt;/span&gt;
    &lt;/button&gt;
    &lt;label&gt;Option A&lt;/label&gt;
  &lt;/div&gt;
&lt;/div&gt;

&lt;!-- Button style --&gt;
&lt;div aspectRadioGroup [(value)]="selected"&gt;
  &lt;span aspectRadioItem value="a"&gt;Option A&lt;/span&gt;
  &lt;span aspectRadioItem value="b"&gt;Option B&lt;/span&gt;
&lt;/div&gt;</code></pre>
  `,
})
export default class RadioGroupPageComponent {
  color = signal('green');
  plan = signal('pro');
  size = signal('md');
  priority = signal('medium');
}
