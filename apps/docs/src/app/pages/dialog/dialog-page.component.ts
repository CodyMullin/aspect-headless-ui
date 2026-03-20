import { Component, inject, signal } from '@angular/core';
import {
  AspectDialogRoot, AspectDialogTrigger, AspectDialogPortal,
  AspectDialogOverlay, AspectDialogContent, AspectDialogTitle,
  AspectDialogDescription, AspectDialogClose,
  DialogService, DialogRef, DIALOG_REF, DIALOG_DATA,
} from '@aspect-ui/angular/dialog';
import { AspectButton } from '@aspect-ui/angular/button';

@Component({
  selector: 'app-dialog-page',
  standalone: true,
  imports: [
    AspectDialogRoot, AspectDialogTrigger, AspectDialogPortal,
    AspectDialogOverlay, AspectDialogContent, AspectDialogTitle,
    AspectDialogDescription, AspectDialogClose, AspectButton,
  ],
  template: `
    <h1>Dialog</h1>
    <p>Modal dialog with focus trapping, scroll lock, and portal rendering. Supports both template-driven and service-driven usage.</p>

    <h2>Basic (Template)</h2>
    <section class="demo">
      <div aspectDialogRoot>
        <button aspectDialogTrigger aspectButton>Open Dialog</button>
        <ng-template aspectDialogPortal>
          <div aspectDialogOverlay></div>
          <div aspectDialogContent>
            <h3 aspectDialogTitle>Welcome</h3>
            <p aspectDialogDescription>This is a basic dialog. Press Escape or click outside to close.</p>
            <button aspectDialogClose aspectButton>Got it</button>
          </div>
        </ng-template>
      </div>
    </section>

    <h2>Confirmation (Template)</h2>
    <section class="demo">
      <div aspectDialogRoot>
        <button aspectDialogTrigger aspectButton>Delete Item</button>
        <ng-template aspectDialogPortal>
          <div aspectDialogOverlay></div>
          <div aspectDialogContent>
            <h3 aspectDialogTitle>Are you sure?</h3>
            <p aspectDialogDescription>
              This action cannot be undone. This will permanently delete the item.
            </p>
            <div style="display:flex;gap:0.5rem;justify-content:flex-end;margin-top:1rem">
              <button aspectDialogClose aspectButton>Cancel</button>
              <button aspectDialogClose aspectButton style="background:#dc2626;color:white;border-color:#dc2626">
                Delete
              </button>
            </div>
          </div>
        </ng-template>
      </div>
    </section>

    <h2>Service — Open Component</h2>
    <section class="demo">
      <button aspectButton (click)="openServiceDialog()">Open via Service</button>
      <p>Result: {{ serviceResult() }}</p>
    </section>

    <h2>Service — With Data</h2>
    <section class="demo">
      <button aspectButton (click)="openWithData()">Edit User</button>
      <p>Result: {{ dataResult() }}</p>
    </section>

    <h2>Service — Lifecycle Hooks</h2>
    <section class="demo">
      <button aspectButton (click)="openWithLifecycle()">Open with Lifecycle Logging</button>
      <p>Events: {{ lifecycleLog() }}</p>
    </section>

    <h2>Usage — Template</h2>
    <pre><code>&lt;div aspectDialogRoot&gt;
  &lt;button aspectDialogTrigger&gt;Open&lt;/button&gt;
  &lt;ng-template aspectDialogPortal&gt;
    &lt;div aspectDialogOverlay&gt;&lt;/div&gt;
    &lt;div aspectDialogContent&gt;
      &lt;h3 aspectDialogTitle&gt;Title&lt;/h3&gt;
      &lt;p aspectDialogDescription&gt;Description&lt;/p&gt;
      &lt;button aspectDialogClose&gt;Close&lt;/button&gt;
    &lt;/div&gt;
  &lt;/ng-template&gt;
&lt;/div&gt;</code></pre>

    <h2>Usage — Service</h2>
    <pre><code>const dialog = inject(DialogService);
const ref = dialog.open(MyComponent, {{ '{' }}
  data: {{ '{' }} name: 'World' {{ '}' }},
  closeOnEscape: true,
  closeOnOverlayClick: true,
{{ '}' }});

ref.beforeOpen.subscribe(() => console.log('before open'));
ref.afterOpen.subscribe(() => console.log('after open'));
ref.beforeClose.subscribe(result => console.log('before close', result));
ref.afterClose.subscribe(result => console.log('after close', result));

// Inside the component:
const ref = inject(DialogRef);
const data = inject(DIALOG_DATA);
ref.close('some result');</code></pre>
  `,
})
export default class DialogPageComponent {
  private readonly dialog = inject(DialogService);

  isOpen = signal(false);
  serviceResult = signal('(none)');
  dataResult = signal('(none)');
  lifecycleLog = signal('(none)');

  openServiceDialog(): void {
    const ref = this.dialog.open(ExampleDialogComponent);
    ref.afterClose.subscribe((result) => {
      this.serviceResult.set(result ? String(result) : 'dismissed');
    });
  }

  openWithData(): void {
    const ref = this.dialog.open(ExampleDataDialogComponent, {
      data: { name: 'Jane Doe', email: 'jane@example.com' },
    });
    ref.afterClose.subscribe((result) => {
      this.dataResult.set(result ? String(result) : 'cancelled');
    });
  }

  openWithLifecycle(): void {
    const log: string[] = [];
    const ref = this.dialog.open(ExampleDialogComponent);
    ref.beforeOpen.subscribe(() => log.push('beforeOpen'));
    ref.afterOpen.subscribe(() => {
      log.push('afterOpen');
      this.lifecycleLog.set(log.join(' → '));
    });
    ref.beforeClose.subscribe(() => {
      log.push('beforeClose');
      this.lifecycleLog.set(log.join(' → '));
    });
    ref.afterClose.subscribe(() => {
      log.push('afterClose');
      this.lifecycleLog.set(log.join(' → '));
    });
  }
}

@Component({
  selector: 'app-example-dialog',
  standalone: true,
  imports: [AspectButton],
  styles: `
    :host { display: block; background: white; border-radius: 8px; padding: 1.5rem; min-width: 320px; box-shadow: 0 8px 32px rgba(0,0,0,0.2); }
    h3 { margin: 0 0 0.5rem; font-size: 1.1rem; }
    p { color: #666; margin: 0 0 1rem; }
  `,
  template: `
    <h3>Service Dialog</h3>
    <p>This dialog was opened via DialogService.</p>
    <div style="display:flex;gap:0.5rem;justify-content:flex-end">
      <button aspectButton (click)="ref.close()">Cancel</button>
      <button aspectButton (click)="ref.close('confirmed')" style="background:#3b82f6;color:white;border-color:#3b82f6">Confirm</button>
    </div>
  `,
})
class ExampleDialogComponent {
  readonly ref = inject(DIALOG_REF);
}

@Component({
  selector: 'app-example-data-dialog',
  standalone: true,
  imports: [AspectButton],
  styles: `
    :host { display: block; background: white; border-radius: 8px; padding: 1.5rem; min-width: 320px; box-shadow: 0 8px 32px rgba(0,0,0,0.2); }
    h3 { margin: 0 0 0.5rem; font-size: 1.1rem; }
    p { color: #666; margin: 0 0 1rem; }
    .field { margin-bottom: 0.75rem; }
    .field label { display: block; font-size: 0.85rem; font-weight: 500; margin-bottom: 0.25rem; }
    .field input { width: 100%; border: 1px solid #ccc; border-radius: 6px; padding: 0.4rem 0.6rem; font: inherit; box-sizing: border-box; }
  `,
  template: `
    <h3>Edit User</h3>
    <div class="field">
      <label>Name</label>
      <input [value]="data.name" #nameInput />
    </div>
    <div class="field">
      <label>Email</label>
      <input [value]="data.email" #emailInput />
    </div>
    <div style="display:flex;gap:0.5rem;justify-content:flex-end">
      <button aspectButton (click)="ref.close()">Cancel</button>
      <button aspectButton (click)="ref.close('Saved: ' + nameInput.value)" style="background:#3b82f6;color:white;border-color:#3b82f6">Save</button>
    </div>
  `,
})
class ExampleDataDialogComponent {
  readonly ref = inject(DIALOG_REF);
  readonly data = inject(DIALOG_DATA) as { name: string; email: string };
}
