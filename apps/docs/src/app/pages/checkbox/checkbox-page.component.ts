import { Component, signal } from '@angular/core';
import { AspectCheckbox, AspectCheckboxIndicator } from '@aspect-ui/angular/checkbox';

@Component({
  selector: 'app-checkbox-page',
  standalone: true,
  imports: [AspectCheckbox, AspectCheckboxIndicator],
  template: `
    <h1>Checkbox</h1>
    <p>Tri-state checkbox with <code>ControlValueAccessor</code> support.</p>

    <h2>Basic</h2>
    <section class="demo">
      <div class="checkbox-field">
        <button aspectCheckbox [(checked)]="acceptTerms">
          <span aspectCheckboxIndicator>&#10003;</span>
        </button>
        <label>Accept terms and conditions</label>
      </div>
      <p>Value: {{ acceptTerms() }}</p>
    </section>

    <h2>Multiple</h2>
    <section class="demo column">
      <div class="checkbox-field">
        <button aspectCheckbox [(checked)]="optEmail">
          <span aspectCheckboxIndicator>&#10003;</span>
        </button>
        <label>Email notifications</label>
      </div>
      <div class="checkbox-field">
        <button aspectCheckbox [(checked)]="optSms">
          <span aspectCheckboxIndicator>&#10003;</span>
        </button>
        <label>SMS notifications</label>
      </div>
      <div class="checkbox-field">
        <button aspectCheckbox [(checked)]="optPush">
          <span aspectCheckboxIndicator>&#10003;</span>
        </button>
        <label>Push notifications</label>
      </div>
    </section>

    <h2>Indeterminate</h2>
    <section class="demo">
      <div class="checkbox-field">
        <button aspectCheckbox [(checked)]="parentChecked" [(indeterminate)]="parentIndeterminate">
          <span aspectCheckboxIndicator>{{ parentIndeterminate() ? '&#8212;' : '&#10003;' }}</span>
        </button>
        <label>Select all</label>
      </div>
    </section>

    <h2>Disabled</h2>
    <section class="demo">
      <div class="checkbox-field">
        <button aspectCheckbox [checked]="true" [disabled]="true">
          <span aspectCheckboxIndicator>&#10003;</span>
        </button>
        <label>Locked option</label>
      </div>
    </section>

    <h2>Usage</h2>
    <pre><code>&lt;div class="checkbox-field"&gt;
  &lt;button aspectCheckbox [(checked)]="isChecked"&gt;
    &lt;span aspectCheckboxIndicator&gt;&amp;#10003;&lt;/span&gt;
  &lt;/button&gt;
  &lt;label&gt;Label text&lt;/label&gt;
&lt;/div&gt;</code></pre>
  `,
})
export default class CheckboxPageComponent {
  acceptTerms = signal(false);
  optEmail = signal(true);
  optSms = signal(false);
  optPush = signal(true);
  parentChecked = signal(false);
  parentIndeterminate = signal(true);
}
