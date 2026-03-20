import { Component, signal } from '@angular/core';
import { AspectFormField, AspectLabel, AspectDescription, AspectError } from '@aspect-ui/angular/form-field';
import { AspectInput } from '@aspect-ui/angular/input';
import { AspectCheckbox, AspectCheckboxIndicator } from '@aspect-ui/angular/checkbox';
import { AspectSwitch, AspectSwitchThumb } from '@aspect-ui/angular/switch';
import { AspectToggle } from '@aspect-ui/angular/toggle';
import { AspectRadioGroup, AspectRadioItem } from '@aspect-ui/angular/radio-group';
import {
  AspectSelect, AspectSelectTrigger, AspectSelectValue,
  AspectSelectContent, AspectSelectItem,
} from '@aspect-ui/angular/select';
import { AspectSlider, AspectSliderTrack, AspectSliderRange, AspectSliderThumb } from '@aspect-ui/angular/slider';

@Component({
  selector: 'app-form-field-page',
  standalone: true,
  imports: [
    AspectFormField, AspectLabel, AspectDescription, AspectError,
    AspectInput,
    AspectCheckbox, AspectCheckboxIndicator,
    AspectSwitch, AspectSwitchThumb,
    AspectToggle,
    AspectRadioGroup, AspectRadioItem,
    AspectSelect, AspectSelectTrigger, AspectSelectValue, AspectSelectContent, AspectSelectItem,
    AspectSlider, AspectSliderTrack, AspectSliderRange, AspectSliderThumb,
  ],
  template: `
    <h1>Form Field</h1>
    <p>Universal wrapper that auto-wires ARIA relationships between a label, any form control, description, and error. Works with every control type.</p>

    <h2>Text Input</h2>
    <section class="demo">
      <div aspectFormField>
        <label aspectLabel>Email address</label>
        <input aspectInput type="email" placeholder="you@example.com" />
        <span aspectDescription>We'll never share your email.</span>
      </div>
    </section>

    <h2>Textarea</h2>
    <section class="demo">
      <div aspectFormField>
        <label aspectLabel>Bio</label>
        <textarea aspectInput placeholder="Tell us about yourself" rows="3"></textarea>
        <span aspectDescription>Max 200 characters.</span>
      </div>
    </section>

    <h2>Input with Error</h2>
    <section class="demo">
      <div aspectFormField>
        <label aspectLabel>Password</label>
        <input aspectInput type="password" placeholder="Enter password" />
        <span aspectDescription>Must be at least 8 characters.</span>
        <span aspectError>Password is too short.</span>
      </div>
    </section>

    <h2>Checkbox</h2>
    <section class="demo">
      <div aspectFormField>
        <label aspectLabel>Terms</label>
        <div class="checkbox-field">
          <button aspectCheckbox [(checked)]="acceptTerms">
            <span aspectCheckboxIndicator>&#10003;</span>
          </button>
          <span>I agree to the terms and conditions</span>
        </div>
        <span aspectDescription>You must accept before continuing.</span>
      </div>
    </section>

    <h2>Switch</h2>
    <section class="demo">
      <div aspectFormField>
        <label aspectLabel>Notifications</label>
        <button aspectSwitch [(checked)]="notifications">
          <span aspectSwitchThumb></span>
        </button>
        <span aspectDescription>Receive push notifications for new messages.</span>
      </div>
    </section>

    <h2>Toggle</h2>
    <section class="demo">
      <div aspectFormField>
        <label aspectLabel>Bold text</label>
        <button aspectToggle [(pressed)]="isBold">
          <strong>B</strong>
        </button>
        <span aspectDescription>Toggle bold formatting.</span>
      </div>
    </section>

    <h2>Radio Group</h2>
    <section class="demo">
      <div aspectFormField>
        <label aspectLabel>Preferred contact</label>
        <div aspectRadioGroup [(value)]="contactMethod" orientation="horizontal">
          <span aspectRadioItem value="email">Email</span>
          <span aspectRadioItem value="phone">Phone</span>
          <span aspectRadioItem value="sms">SMS</span>
        </div>
        <span aspectDescription>How should we reach you?</span>
      </div>
    </section>

    <h2>Select</h2>
    <section class="demo">
      <div aspectFormField>
        <label aspectLabel>Country</label>
        <div aspectSelect [(value)]="country">
          <button aspectSelectTrigger>
            <span aspectSelectValue placeholder="Choose a country"></span> &#9662;
          </button>
          <ng-template aspectSelectContent>
            <div aspectSelectItem value="us" label="United States">United States</div>
            <div aspectSelectItem value="uk" label="United Kingdom">United Kingdom</div>
            <div aspectSelectItem value="ca" label="Canada">Canada</div>
            <div aspectSelectItem value="au" label="Australia">Australia</div>
          </ng-template>
        </div>
        <span aspectDescription>Select your country of residence.</span>
      </div>
    </section>

    <h2>Slider</h2>
    <section class="demo">
      <div aspectFormField>
        <label aspectLabel>Volume</label>
        <div aspectSlider [(value)]="volume" [min]="0" [max]="100">
          <div aspectSliderTrack>
            <div aspectSliderRange></div>
            <div aspectSliderThumb></div>
          </div>
        </div>
        <span aspectDescription>Adjust the volume level ({{ volume() }}%).</span>
      </div>
    </section>

    <h2>Full Form Example</h2>
    <section class="demo">
      <div aspectFormField>
        <label aspectLabel>Full name</label>
        <input aspectInput type="text" placeholder="Jane Doe" />
      </div>

      <div aspectFormField>
        <label aspectLabel>Email</label>
        <input aspectInput type="email" placeholder="jane@example.com" />
      </div>

      <div aspectFormField>
        <label aspectLabel>Role</label>
        <div aspectSelect [(value)]="role">
          <button aspectSelectTrigger>
            <span aspectSelectValue placeholder="Select role"></span> &#9662;
          </button>
          <ng-template aspectSelectContent>
            <div aspectSelectItem value="admin" label="Admin">Admin</div>
            <div aspectSelectItem value="editor" label="Editor">Editor</div>
            <div aspectSelectItem value="viewer" label="Viewer">Viewer</div>
          </ng-template>
        </div>
      </div>

      <div aspectFormField>
        <label aspectLabel>Experience (years)</label>
        <div aspectSlider [(value)]="experience" [min]="0" [max]="30">
          <div aspectSliderTrack>
            <div aspectSliderRange></div>
            <div aspectSliderThumb></div>
          </div>
        </div>
      </div>

      <div aspectFormField>
        <label aspectLabel>Email updates</label>
        <button aspectSwitch [(checked)]="emailUpdates">
          <span aspectSwitchThumb></span>
        </button>
      </div>

      <div aspectFormField>
        <label aspectLabel>Agree to terms</label>
        <div class="checkbox-field">
          <button aspectCheckbox [(checked)]="agreed">
            <span aspectCheckboxIndicator>&#10003;</span>
          </button>
          <span>I have read and accept the terms</span>
        </div>
      </div>
    </section>

    <h2>Usage</h2>
    <pre><code>&lt;!-- Works with any control --&gt;
&lt;div aspectFormField&gt;
  &lt;label aspectLabel&gt;Label&lt;/label&gt;

  &lt;!-- Any one of these: --&gt;
  &lt;input aspectInput /&gt;
  &lt;button aspectCheckbox&gt;...&lt;/button&gt;
  &lt;button aspectSwitch&gt;...&lt;/button&gt;
  &lt;button aspectToggle&gt;...&lt;/button&gt;
  &lt;div aspectRadioGroup&gt;...&lt;/div&gt;
  &lt;div aspectSelect&gt;...&lt;/div&gt;
  &lt;div aspectSlider&gt;...&lt;/div&gt;

  &lt;span aspectDescription&gt;Helper text&lt;/span&gt;
  &lt;span aspectError&gt;Error message&lt;/span&gt;
&lt;/div&gt;</code></pre>
  `,
})
export default class FormFieldPageComponent {
  acceptTerms = signal(false);
  notifications = signal(true);
  isBold = signal(false);
  contactMethod = signal('email');
  country = signal('');
  role = signal('');
  emailUpdates = signal(false);
  agreed = signal(false);
  volume = signal(50);
  experience = signal(5);
}
