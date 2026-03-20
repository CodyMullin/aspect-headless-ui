import { Component, signal } from '@angular/core';
import {
  AspectColorPicker, AspectColorSwatch, AspectColorSwatchItem,
  AspectColorWheel, AspectColorArea, AspectColorAreaThumb,
  AspectColorChannelSlider, AspectColorChannelSliderTrack, AspectColorChannelSliderThumb,
  AspectColorInput, AspectColorPreview,
} from '@aspect-ui/angular/color-picker';

@Component({
  selector: 'app-color-picker-page',
  standalone: true,
  imports: [
    AspectColorPicker, AspectColorSwatch, AspectColorSwatchItem,
    AspectColorWheel, AspectColorArea, AspectColorAreaThumb,
    AspectColorChannelSlider, AspectColorChannelSliderTrack, AspectColorChannelSliderThumb,
    AspectColorInput, AspectColorPreview,
  ],
  template: `
    <h1>Color Picker</h1>
    <p>Full-featured color picker with swatch grid, color wheel, gradient area, and channel sliders.</p>

    <div aspectColorPicker [(color)]="selectedColor">
      <h2>Color Swatches</h2>
      <section class="demo">
        <div aspectColorSwatch class="swatch-grid">
          @for (c of swatches; track c) {
            <div aspectColorSwatchItem [color]="c"></div>
          }
        </div>
      </section>

      <h2>Color Wheel</h2>
      <section class="demo" style="display:flex;gap:1.5rem;align-items:start">
        <div class="wheel-container">
          <canvas aspectColorWheel width="200" height="200"></canvas>
        </div>
        <div style="flex:1">
          <div class="color-info">
            <div aspectColorPreview class="preview-large"></div>
            <div>
              <p style="margin:0;font-weight:600">{{ selectedColor() }}</p>
              <p style="margin:0.25rem 0 0;color:#666;font-size:0.85rem">Use the wheel to pick a hue</p>
            </div>
          </div>
        </div>
      </section>

      <h2>Color Area</h2>
      <section class="demo">
        <div class="area-container">
          <canvas aspectColorArea width="280" height="180"></canvas>
          <div aspectColorAreaThumb class="area-thumb"></div>
        </div>
      </section>

      <h2>Channel Sliders</h2>
      <section class="demo column">
        <div class="channel-row">
          <label>H</label>
          <div aspectColorChannelSlider channel="hue" class="channel-slider">
            <div aspectColorChannelSliderTrack channel="hue" class="channel-track"></div>
            <div aspectColorChannelSliderThumb channel="hue" class="channel-thumb"></div>
          </div>
        </div>
        <div class="channel-row">
          <label>S</label>
          <div aspectColorChannelSlider channel="saturation" class="channel-slider">
            <div aspectColorChannelSliderTrack channel="saturation" class="channel-track"></div>
            <div aspectColorChannelSliderThumb channel="saturation" class="channel-thumb"></div>
          </div>
        </div>
        <div class="channel-row">
          <label>L</label>
          <div aspectColorChannelSlider channel="lightness" class="channel-slider">
            <div aspectColorChannelSliderTrack channel="lightness" class="channel-track"></div>
            <div aspectColorChannelSliderThumb channel="lightness" class="channel-thumb"></div>
          </div>
        </div>
      </section>

      <h2>Hex Input</h2>
      <section class="demo row">
        <div aspectColorPreview class="preview-small"></div>
        <input aspectColorInput class="hex-input" />
      </section>
    </div>

    <p>Selected: {{ selectedColor() }}</p>

    <h2>Swatches Only</h2>
    <section class="demo">
      <div aspectColorPicker [(color)]="swatchOnly">
        <div aspectColorSwatch class="swatch-grid">
          @for (c of swatches; track c) {
            <div aspectColorSwatchItem [color]="c"></div>
          }
        </div>
        <div style="display:flex;align-items:center;gap:0.5rem;margin-top:0.75rem">
          <div aspectColorPreview class="preview-small"></div>
          <span>{{ swatchOnly() }}</span>
        </div>
      </div>
    </section>

    <h2>Usage</h2>
    <pre><code>&lt;div aspectColorPicker [(color)]="myColor"&gt;
  &lt;!-- Swatches --&gt;
  &lt;div aspectColorSwatch&gt;
    &lt;div aspectColorSwatchItem color="#ef4444"&gt;&lt;/div&gt;
    &lt;div aspectColorSwatchItem color="#3b82f6"&gt;&lt;/div&gt;
  &lt;/div&gt;

  &lt;!-- Color wheel --&gt;
  &lt;canvas aspectColorWheel width="200" height="200"&gt;&lt;/canvas&gt;

  &lt;!-- Gradient area --&gt;
  &lt;canvas aspectColorArea width="280" height="180"&gt;&lt;/canvas&gt;
  &lt;div aspectColorAreaThumb&gt;&lt;/div&gt;

  &lt;!-- Channel sliders --&gt;
  &lt;div aspectColorChannelSlider channel="hue"&gt;
    &lt;div aspectColorChannelSliderTrack channel="hue"&gt;&lt;/div&gt;
    &lt;div aspectColorChannelSliderThumb channel="hue"&gt;&lt;/div&gt;
  &lt;/div&gt;

  &lt;!-- Hex input --&gt;
  &lt;input aspectColorInput /&gt;
  &lt;div aspectColorPreview&gt;&lt;/div&gt;
&lt;/div&gt;</code></pre>
  `,
  styles: `
    .swatch-grid {
      display: grid; grid-template-columns: repeat(10, 1fr); gap: 4px;
    }
    [aspectColorSwatchItem] {
      width: 28px; height: 28px; border-radius: 4px; cursor: pointer;
      border: 2px solid transparent; outline: none; transition: border-color 0.15s;
    }
    [aspectColorSwatchItem]:hover { border-color: #999; }
    [aspectColorSwatchItem][data-selected] { border-color: #1a1a1a; }

    .wheel-container { position: relative; }
    canvas[aspectColorWheel] { cursor: crosshair; border-radius: 50%; }

    .area-container { position: relative; display: inline-block; }
    canvas[aspectColorArea] { cursor: crosshair; border-radius: 6px; display: block; }
    .area-thumb {
      position: absolute; width: 16px; height: 16px; border-radius: 50%;
      border: 2px solid white; box-shadow: 0 0 2px rgba(0,0,0,0.5);
      transform: translate(-50%, -50%); pointer-events: none;
    }

    .color-info { display: flex; align-items: center; gap: 0.75rem; }
    .preview-large { width: 48px; height: 48px; border-radius: 8px; border: 1px solid #e5e5e5; flex-shrink: 0; }
    .preview-small { width: 28px; height: 28px; border-radius: 6px; border: 1px solid #e5e5e5; flex-shrink: 0; }

    .channel-row { display: flex; align-items: center; gap: 0.75rem; }
    .channel-row label { width: 1rem; font-weight: 600; font-size: 0.85rem; color: #666; }
    .channel-slider { position: relative; flex: 1; height: 24px; cursor: pointer; touch-action: none; }
    .channel-track { position: absolute; inset: 0; border-radius: 6px; }
    .channel-thumb {
      position: absolute; top: 50%; width: 16px; height: 16px; border-radius: 50%;
      border: 2px solid white; box-shadow: 0 0 2px rgba(0,0,0,0.4);
      transform: translate(-50%, -50%); pointer-events: none;
    }

    .hex-input { border: 1px solid #ccc; border-radius: 6px; padding: 0.4rem 0.6rem; font: inherit; width: 120px; }
  `,
})
export default class ColorPickerPageComponent {
  selectedColor = signal('#3b82f6');
  swatchOnly = signal('#ef4444');

  swatches = [
    '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16',
    '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9',
    '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef',
    '#ec4899', '#f43f5e', '#78716c', '#1a1a1a', '#ffffff',
  ];
}
