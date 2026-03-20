import { Component, signal } from '@angular/core';
import { AspectSlider, AspectSliderTrack, AspectSliderRange, AspectSliderThumb } from '@aspect-ui/angular/slider';

@Component({
  selector: 'app-slider-page',
  standalone: true,
  imports: [AspectSlider, AspectSliderTrack, AspectSliderRange, AspectSliderThumb],
  template: `
    <h1>Slider</h1>
    <p>Range input with drag, click-to-seek, and full keyboard support.</p>

    <h2>Basic</h2>
    <section class="demo">
      <div aspectSlider [(value)]="volume" [min]="0" [max]="100">
        <div aspectSliderTrack>
          <div aspectSliderRange></div>
          <div aspectSliderThumb></div>
        </div>
      </div>
      <p>Volume: {{ volume() }}</p>
    </section>

    <h2>Custom Range</h2>
    <section class="demo">
      <div aspectSlider [(value)]="temperature" [min]="-20" [max]="50" [step]="5">
        <div aspectSliderTrack>
          <div aspectSliderRange></div>
          <div aspectSliderThumb></div>
        </div>
      </div>
      <p>Temperature: {{ temperature() }}°C</p>
    </section>

    <h2>Fine Steps</h2>
    <section class="demo">
      <div aspectSlider [(value)]="opacity" [min]="0" [max]="1" [step]="0.01">
        <div aspectSliderTrack>
          <div aspectSliderRange></div>
          <div aspectSliderThumb></div>
        </div>
      </div>
      <p>Opacity: {{ opacity().toFixed(2) }}</p>
    </section>

    <h2>Disabled</h2>
    <section class="demo">
      <div aspectSlider [value]="60" [disabled]="true">
        <div aspectSliderTrack>
          <div aspectSliderRange></div>
          <div aspectSliderThumb></div>
        </div>
      </div>
    </section>

    <h2>Vertical</h2>
    <section class="demo" style="display:flex;gap:2rem;padding:1rem 2rem">
      <div aspectSlider [(value)]="v1" orientation="vertical">
        <div aspectSliderTrack>
          <div aspectSliderRange></div>
          <div aspectSliderThumb></div>
        </div>
      </div>
      <div aspectSlider [(value)]="v2" orientation="vertical">
        <div aspectSliderTrack>
          <div aspectSliderRange></div>
          <div aspectSliderThumb></div>
        </div>
      </div>
      <div aspectSlider [(value)]="v3" orientation="vertical">
        <div aspectSliderTrack>
          <div aspectSliderRange></div>
          <div aspectSliderThumb></div>
        </div>
      </div>
    </section>

    <h2>Usage</h2>
    <pre><code>&lt;div aspectSlider [(value)]="val" [min]="0" [max]="100" [step]="1"&gt;
  &lt;div aspectSliderTrack&gt;
    &lt;div aspectSliderRange&gt;&lt;/div&gt;
    &lt;div aspectSliderThumb&gt;&lt;/div&gt;
  &lt;/div&gt;
&lt;/div&gt;</code></pre>
  `,
})
export default class SliderPageComponent {
  volume = signal(50);
  temperature = signal(20);
  opacity = signal(0.75);
  v1 = signal(30);
  v2 = signal(60);
  v3 = signal(80);
}
