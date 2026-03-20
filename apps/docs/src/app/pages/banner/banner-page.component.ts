import { Component, signal } from '@angular/core';
import { AspectBanner, AspectBannerClose } from '@aspect-ui/angular/banner';

@Component({
  selector: 'app-banner-page',
  standalone: true,
  imports: [AspectBanner, AspectBannerClose],
  template: `
    <h1>Banner</h1>
    <p>Prominent message for status, warnings, or errors. Uses <code>role="status"</code> for info/success and <code>role="alert"</code> for warning/error.</p>

    <h2>Variants</h2>
    <section class="demo column">
      <div aspectBanner variant="info" class="banner info">
        <span>ℹ️ This is an informational banner.</span>
      </div>
      <div aspectBanner variant="success" class="banner success">
        <span>✓ Changes saved successfully.</span>
      </div>
      <div aspectBanner variant="warning" class="banner warning">
        <span>⚠ Your trial expires in 3 days.</span>
      </div>
      <div aspectBanner variant="error" class="banner error">
        <span>✕ Failed to save changes.</span>
      </div>
    </section>

    <h2>Dismissible</h2>
    <section class="demo column">
      @if (showDismissible()) {
        <div aspectBanner variant="info" class="banner info" (dismissed)="onDismissed()">
          <span>ℹ️ This banner can be dismissed.</span>
          <button aspectBannerClose class="close-btn">✕</button>
        </div>
      }
      @if (!showDismissible()) {
        <button class="reset-btn" (click)="showDismissible.set(true)">Show banner again</button>
      }
    </section>

    <h2>Two-way Binding</h2>
    <section class="demo column">
      @if (controlledOpen()) {
        <div aspectBanner variant="warning" [(open)]="controlledOpen" class="banner warning">
          <span>⚠ Controlled banner</span>
          <button aspectBannerClose class="close-btn">✕</button>
        </div>
      }
      <div class="row">
        <span>Open: {{ controlledOpen() }}</span>
        <button class="reset-btn" (click)="controlledOpen.set(!controlledOpen())">Toggle</button>
      </div>
    </section>

    <h2>Usage</h2>
    <pre><code>&lt;!-- Basic --&gt;
&lt;div aspectBanner variant="info"&gt;
  &lt;span&gt;An informational message.&lt;/span&gt;
&lt;/div&gt;

&lt;!-- Dismissible --&gt;
&lt;div aspectBanner variant="warning" (dismissed)="onDismissed()"&gt;
  &lt;span&gt;A warning you can dismiss.&lt;/span&gt;
  &lt;button aspectBannerClose&gt;✕&lt;/button&gt;
&lt;/div&gt;

&lt;!-- Two-way open binding --&gt;
&lt;div aspectBanner [(open)]="isOpen" variant="error"&gt;
  &lt;span&gt;Something went wrong.&lt;/span&gt;
  &lt;button aspectBannerClose&gt;✕&lt;/button&gt;
&lt;/div&gt;</code></pre>
  `,
  styles: `
    .banner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.75rem 1rem;
      border-radius: 6px;
      font-size: 0.9rem;
    }
    .banner.info { background: #eff6ff; color: #1e40af; border: 1px solid #bfdbfe; }
    .banner.success { background: #f0fdf4; color: #166534; border: 1px solid #bbf7d0; }
    .banner.warning { background: #fffbeb; color: #92400e; border: 1px solid #fde68a; }
    .banner.error { background: #fef2f2; color: #991b1b; border: 1px solid #fecaca; }
    .close-btn {
      background: none;
      border: none;
      cursor: pointer;
      font-size: 1rem;
      color: inherit;
      padding: 0.25rem;
      line-height: 1;
    }
    .reset-btn {
      padding: 0.4rem 0.8rem;
      border: 1px solid #d1d5db;
      border-radius: 4px;
      background: #fff;
      cursor: pointer;
    }
    .row { display: flex; align-items: center; gap: 0.75rem; }
  `,
})
export default class BannerPageComponent {
  showDismissible = signal(true);
  controlledOpen = signal(true);

  onDismissed(): void {
    this.showDismissible.set(false);
  }
}
