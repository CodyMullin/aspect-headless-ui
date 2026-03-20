import { Component, signal } from '@angular/core';
import { AspectMeter, AspectMeterTrack, AspectMeterIndicator } from '@aspect-ui/angular/meter';

@Component({
  selector: 'app-meter-page',
  standalone: true,
  imports: [AspectMeter, AspectMeterTrack, AspectMeterIndicator],
  template: `
    <h1>Meter</h1>
    <p>Read-only gauge displaying a scalar value within a known range. Uses <code>role="meter"</code> with low/high/optimum thresholds.</p>

    <h2>Basic</h2>
    <section class="demo column">
      <div aspectMeter [value]="70">
        <div aspectMeterTrack class="track">
          <div aspectMeterIndicator class="indicator"></div>
        </div>
      </div>
    </section>

    <h2>With Thresholds</h2>
    <section class="demo column">
      <label>Low (25%)</label>
      <div aspectMeter [value]="25" [low]="30" [high]="70">
        <div aspectMeterTrack class="track">
          <div aspectMeterIndicator class="indicator"></div>
        </div>
      </div>

      <label>Optimum (55%)</label>
      <div aspectMeter [value]="55" [low]="30" [high]="70">
        <div aspectMeterTrack class="track">
          <div aspectMeterIndicator class="indicator"></div>
        </div>
      </div>

      <label>High (85%)</label>
      <div aspectMeter [value]="85" [low]="30" [high]="70">
        <div aspectMeterTrack class="track">
          <div aspectMeterIndicator class="indicator"></div>
        </div>
      </div>
    </section>

    <h2>Interactive</h2>
    <section class="demo column">
      <div>
        <input type="range" min="0" max="100" [value]="interactiveValue()" (input)="interactiveValue.set(+$any($event.target).value)" />
        <span>{{ interactiveValue() }}%</span>
      </div>
      <div aspectMeter [value]="interactiveValue()" [low]="30" [high]="70" [valueText]="interactiveValue() + '%'">
        <div aspectMeterTrack class="track">
          <div aspectMeterIndicator class="indicator"></div>
        </div>
      </div>
    </section>

    <h2>Password Strength</h2>
    <section class="demo column">
      <div aspectMeter [value]="passwordStrength()" [min]="0" [max]="4" [low]="2" [high]="3" [valueText]="strengthLabel()">
        <div aspectMeterTrack class="track">
          <div aspectMeterIndicator class="indicator"></div>
        </div>
      </div>
      <span>{{ strengthLabel() }}</span>
      <div style="display:flex;gap:0.5rem">
        @for (level of [0,1,2,3,4]; track level) {
          <button class="strength-btn" (click)="passwordStrength.set(level)">{{ level }}</button>
        }
      </div>
    </section>

    <h2>Usage</h2>
    <pre><code>&lt;div aspectMeter [value]="75" [low]="30" [high]="70"&gt;
  &lt;div aspectMeterTrack&gt;
    &lt;div aspectMeterIndicator&gt;&lt;/div&gt;
  &lt;/div&gt;
&lt;/div&gt;

&lt;!-- data-state: "low" | "optimum" | "high" --&gt;
&lt;!-- Style the indicator based on state: --&gt;
&lt;!-- [data-state="low"] {{ '{' }} background: red; {{ '}' }} --&gt;
&lt;!-- [data-state="optimum"] {{ '{' }} background: yellow; {{ '}' }} --&gt;
&lt;!-- [data-state="high"] {{ '{' }} background: green; {{ '}' }} --&gt;</code></pre>
  `,
  styles: `
    label { font-size: 0.85rem; color: #666; margin-bottom: 0.25rem; }
    .track {
      width: 100%;
      height: 8px;
      background: #e5e7eb;
      border-radius: 4px;
      overflow: hidden;
      margin-bottom: 0.75rem;
    }
    .indicator {
      height: 100%;
      border-radius: 4px;
      transition: width 0.2s ease;
    }
    .indicator[data-state="low"] { background: #ef4444; }
    .indicator[data-state="optimum"] { background: #f59e0b; }
    .indicator[data-state="high"] { background: #22c55e; }
    .strength-btn {
      padding: 0.3rem 0.7rem;
      border: 1px solid #d1d5db;
      border-radius: 4px;
      background: #fff;
      cursor: pointer;
    }
  `,
})
export default class MeterPageComponent {
  interactiveValue = signal(50);
  passwordStrength = signal(2);

  strengthLabel = () => {
    const labels = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'];
    return labels[this.passwordStrength()];
  };
}
