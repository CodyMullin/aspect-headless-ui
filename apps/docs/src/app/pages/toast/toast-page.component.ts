import { Component, inject } from '@angular/core';
import { AspectToaster, AspectToastTemplate, AspectToastClose, ToastService } from '@aspect-ui/angular/toast';
import { AspectButton } from '@aspect-ui/angular/button';

@Component({
  selector: 'app-toast-page',
  standalone: true,
  imports: [AspectToaster, AspectToastTemplate, AspectToastClose, AspectButton],
  template: `
    <h1>Toast</h1>
    <p>Stacking toast notifications with auto-dismiss, hover-to-expand, and imperative API.</p>

    <h2>Basic</h2>
    <section class="demo row">
      <button aspectButton (click)="toast.show('File saved successfully')">Default</button>
      <button aspectButton (click)="toast.success('Upload complete')">Success</button>
      <button aspectButton (click)="toast.error('Network error', { description: 'Check your connection' })">Error</button>
      <button aspectButton (click)="toast.warning('Disk space low')">Warning</button>
      <button aspectButton (click)="toast.info('New version available')">Info</button>
      <button aspectButton (click)="toast.loading('Processing...')">Loading</button>
    </section>

    <h2>With Description</h2>
    <section class="demo row">
      <button aspectButton (click)="toast.success('Payment received', { description: 'Order #1234 has been confirmed.' })">
        With Description
      </button>
    </section>

    <h2>Dismiss All</h2>
    <section class="demo row">
      <button aspectButton (click)="addMultiple()">Add 5 Toasts</button>
      <button aspectButton (click)="toast.dismissAll()">Dismiss All</button>
    </section>

    <h2>Custom Template</h2>
    <section class="demo row">
      <button aspectButton (click)="toast.show('Custom styled toast')">Show Custom</button>
    </section>

    <aspect-toaster position="bottom-right" [visibleToasts]="3" [duration]="4000">
      <ng-template aspectToastTemplate let-t>
        <div style="display:flex;align-items:center;gap:8px;padding:12px 16px;background:white;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.15);border:1px solid #e5e7eb">
          @if (t.type === 'success') {
            <span style="color:#22c55e;font-size:1.2em">&#10003;</span>
          } @else if (t.type === 'error') {
            <span style="color:#ef4444;font-size:1.2em">&#10007;</span>
          } @else if (t.type === 'warning') {
            <span style="color:#f59e0b;font-size:1.2em">&#9888;</span>
          } @else if (t.type === 'info') {
            <span style="color:#3b82f6;font-size:1.2em">&#8505;</span>
          } @else if (t.type === 'loading') {
            <span style="color:#6b7280;font-size:1.2em">&#8987;</span>
          }
          <div style="flex:1;min-width:0">
            <div style="font-weight:500">{{ t.message }}</div>
            @if (t.description) {
              <div style="font-size:0.85em;color:#6b7280;margin-top:2px">{{ t.description }}</div>
            }
          </div>
          <button aspectToastClose style="background:none;border:none;cursor:pointer;opacity:0.5;font-size:1.1em;padding:0 2px">&times;</button>
        </div>
      </ng-template>
    </aspect-toaster>

    <h2>Usage</h2>
    <pre><code>&lt;!-- Place once in app root --&gt;
&lt;aspect-toaster position="bottom-right" [visibleToasts]="3" [duration]="4000" /&gt;

&lt;!-- Or with custom template --&gt;
&lt;aspect-toaster&gt;
  &lt;ng-template aspectToastTemplate let-t&gt;
    &lt;div&gt;{{ '{{' }} t.message {{ '}}' }}&lt;/div&gt;
    &lt;button aspectToastClose&gt;&times;&lt;/button&gt;
  &lt;/ng-template&gt;
&lt;/aspect-toaster&gt;</code></pre>

    <pre><code>const toast = inject(ToastService);
toast.show('File saved');
toast.success('Upload complete');
toast.error('Network error', {{ '{' }} description: 'Check your connection' {{ '}' }});
toast.dismiss(id);
toast.dismissAll();</code></pre>
  `,
})
export default class ToastPageComponent {
  protected readonly toast = inject(ToastService);

  addMultiple(): void {
    this.toast.show('Notification 1');
    setTimeout(() => this.toast.info('Notification 2'), 100);
    setTimeout(() => this.toast.success('Notification 3'), 200);
    setTimeout(() => this.toast.warning('Notification 4'), 300);
    setTimeout(() => this.toast.error('Notification 5'), 400);
  }
}
