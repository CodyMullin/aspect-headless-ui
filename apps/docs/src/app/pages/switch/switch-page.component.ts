import { Component, signal } from '@angular/core';
import { AspectSwitch, AspectSwitchThumb } from '@aspect-ui/angular/switch';

@Component({
  selector: 'app-switch-page',
  standalone: true,
  imports: [AspectSwitch, AspectSwitchThumb],
  template: `
    <h1>Switch</h1>
    <p>On/off toggle with <code>role="switch"</code> and <code>ControlValueAccessor</code>.</p>

    <h2>Basic</h2>
    <section class="demo row">
      <button aspectSwitch [(checked)]="airplaneMode">
        <span aspectSwitchThumb></span>
      </button>
      <span>Airplane Mode: {{ airplaneMode() ? 'ON' : 'OFF' }}</span>
    </section>

    <h2>Multiple Switches</h2>
    <section class="demo column">
      <div class="switch-row">
        <button aspectSwitch [(checked)]="wifi">
          <span aspectSwitchThumb></span>
        </button>
        <span>Wi-Fi</span>
      </div>
      <div class="switch-row">
        <button aspectSwitch [(checked)]="bluetooth">
          <span aspectSwitchThumb></span>
        </button>
        <span>Bluetooth</span>
      </div>
      <div class="switch-row">
        <button aspectSwitch [(checked)]="darkMode">
          <span aspectSwitchThumb></span>
        </button>
        <span>Dark Mode</span>
      </div>
    </section>

    <h2>Disabled</h2>
    <section class="demo row">
      <button aspectSwitch [checked]="true" [disabled]="true">
        <span aspectSwitchThumb></span>
      </button>
      <span>Forced on</span>
    </section>

    <h2>Usage</h2>
    <pre><code>&lt;button aspectSwitch [(checked)]="isOn"&gt;
  &lt;span aspectSwitchThumb&gt;&lt;/span&gt;
&lt;/button&gt;</code></pre>
  `,
  styles: `
    .switch-row { display: flex; align-items: center; gap: 0.75rem; }
  `,
})
export default class SwitchPageComponent {
  airplaneMode = signal(false);
  wifi = signal(true);
  bluetooth = signal(false);
  darkMode = signal(false);
}
