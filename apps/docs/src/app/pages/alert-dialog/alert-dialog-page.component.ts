import { Component, inject, signal } from '@angular/core';
import {
  AspectAlertDialog, AspectAlertDialogTrigger, AspectAlertDialogPortal,
  AspectAlertDialogOverlay, AspectAlertDialogContent, AspectAlertDialogTitle,
  AspectAlertDialogDescription, AspectAlertDialogAction, AspectAlertDialogCancel,
  AlertDialogService, ALERT_DIALOG_REF, ALERT_DIALOG_DATA,
} from '@aspect-ui/angular/alert-dialog';
import { AspectButton } from '@aspect-ui/angular/button';

@Component({
  selector: 'app-alert-dialog-page',
  standalone: true,
  imports: [
    AspectAlertDialog, AspectAlertDialogTrigger, AspectAlertDialogPortal,
    AspectAlertDialogOverlay, AspectAlertDialogContent, AspectAlertDialogTitle,
    AspectAlertDialogDescription, AspectAlertDialogAction, AspectAlertDialogCancel,
    AspectButton,
  ],
  template: `
    <h1>Alert Dialog</h1>
    <p>Modal that requires an explicit action to dismiss. Cannot be closed via Escape, overlay click, or any other means — the user must choose one of the provided actions.</p>

    <h2>Delete Confirmation (Template)</h2>
    <section class="demo">
      <div aspectAlertDialog (action)="onDelete()" (cancel)="onCancel()">
        <button aspectAlertDialogTrigger aspectButton>Delete Account</button>
        <ng-template aspectAlertDialogPortal>
          <div aspectAlertDialogOverlay></div>
          <div aspectAlertDialogContent>
            <h3 aspectAlertDialogTitle>Delete account?</h3>
            <p aspectAlertDialogDescription>
              This will permanently delete your account and all associated data. This action cannot be undone.
            </p>
            <div class="alert-dialog-actions">
              <button aspectAlertDialogCancel aspectButton>Cancel</button>
              <button aspectAlertDialogAction aspectButton class="destructive">Yes, delete</button>
            </div>
          </div>
        </ng-template>
      </div>
      <p>Last action: {{ lastAction() }}</p>
    </section>

    <h2>Unsaved Changes (Template)</h2>
    <section class="demo">
      <div aspectAlertDialog (action)="lastAction.set('Discarded changes')" (cancel)="lastAction.set('Kept editing')">
        <button aspectAlertDialogTrigger aspectButton>Leave Page</button>
        <ng-template aspectAlertDialogPortal>
          <div aspectAlertDialogOverlay></div>
          <div aspectAlertDialogContent>
            <h3 aspectAlertDialogTitle>Unsaved changes</h3>
            <p aspectAlertDialogDescription>
              You have unsaved changes. If you leave now, your changes will be lost.
            </p>
            <div class="alert-dialog-actions">
              <button aspectAlertDialogCancel aspectButton>Keep editing</button>
              <button aspectAlertDialogAction aspectButton class="destructive">Discard</button>
            </div>
          </div>
        </ng-template>
      </div>
    </section>

    <h2>Service — Delete Confirmation</h2>
    <section class="demo">
      <button aspectButton (click)="openServiceAlert()">Delete via Service</button>
      <p>Result: {{ serviceResult() }}</p>
    </section>

    <h2>Service — With Data</h2>
    <section class="demo">
      <button aspectButton (click)="openWithData()">Revoke Access</button>
      <p>Result: {{ dataResult() }}</p>
    </section>

    <h2>Service — Lifecycle Hooks</h2>
    <section class="demo">
      <button aspectButton (click)="openWithLifecycle()">Open with Lifecycle</button>
      <p>Events: {{ lifecycleLog() }}</p>
    </section>

    <h2>Usage — Template</h2>
    <pre><code>&lt;div aspectAlertDialog (action)="onConfirm()" (cancel)="onCancel()"&gt;
  &lt;button aspectAlertDialogTrigger&gt;Open&lt;/button&gt;
  &lt;ng-template aspectAlertDialogPortal&gt;
    &lt;div aspectAlertDialogOverlay&gt;&lt;/div&gt;
    &lt;div aspectAlertDialogContent&gt;
      &lt;h3 aspectAlertDialogTitle&gt;Are you sure?&lt;/h3&gt;
      &lt;p aspectAlertDialogDescription&gt;This cannot be undone.&lt;/p&gt;
      &lt;button aspectAlertDialogCancel&gt;Cancel&lt;/button&gt;
      &lt;button aspectAlertDialogAction&gt;Confirm&lt;/button&gt;
    &lt;/div&gt;
  &lt;/ng-template&gt;
&lt;/div&gt;</code></pre>

    <h2>Usage — Service</h2>
    <pre><code>const alertDialog = inject(AlertDialogService);
const ref = alertDialog.open(MyAlertComponent, {{ '{' }}
  data: {{ '{' }} itemName: 'Project X' {{ '}' }},
{{ '}' }});

ref.afterClose.subscribe(({{ '{' }} role, result {{ '}' }}) => {{ '{' }}
  if (role === 'action') {{ '{' }} /* confirmed */ {{ '}' }}
  if (role === 'cancel') {{ '{' }} /* cancelled */ {{ '}' }}
{{ '}' }});

// Inside the component:
const ref = inject(ALERT_DIALOG_REF);
ref.action();   // closes with role 'action'
ref.cancel();   // closes with role 'cancel'</code></pre>
  `,
  styles: `
    .alert-dialog-actions { display: flex; gap: 0.5rem; justify-content: flex-end; margin-top: 1.25rem; }
    .destructive { background: #dc2626; color: white; border-color: #dc2626; }
    .destructive:hover { background: #b91c1c; border-color: #b91c1c; }
  `,
})
export default class AlertDialogPageComponent {
  private readonly alertDialog = inject(AlertDialogService);

  lastAction = signal('(none)');
  serviceResult = signal('(none)');
  dataResult = signal('(none)');
  lifecycleLog = signal('(none)');

  onDelete(): void {
    this.lastAction.set('Account deleted');
  }

  onCancel(): void {
    this.lastAction.set('Cancelled');
  }

  openServiceAlert(): void {
    const ref = this.alertDialog.open(ExampleAlertComponent);
    ref.afterClose.subscribe(({ role }) => {
      this.serviceResult.set(role === 'action' ? 'Deleted' : 'Cancelled');
    });
  }

  openWithData(): void {
    const ref = this.alertDialog.open(ExampleDataAlertComponent, {
      data: { userName: 'Jane Doe' },
    });
    ref.afterClose.subscribe(({ role }) => {
      this.dataResult.set(role === 'action' ? 'Access revoked' : 'Kept access');
    });
  }

  openWithLifecycle(): void {
    const log: string[] = [];
    const ref = this.alertDialog.open(ExampleAlertComponent);
    ref.beforeOpen.subscribe(() => log.push('beforeOpen'));
    ref.afterOpen.subscribe(() => {
      log.push('afterOpen');
      this.lifecycleLog.set(log.join(' → '));
    });
    ref.beforeClose.subscribe(({ role }) => {
      log.push(`beforeClose(${role})`);
      this.lifecycleLog.set(log.join(' → '));
    });
    ref.afterClose.subscribe(({ role }) => {
      log.push(`afterClose(${role})`);
      this.lifecycleLog.set(log.join(' → '));
    });
  }
}

@Component({
  selector: 'app-example-alert',
  standalone: true,
  imports: [AspectButton],
  styles: `
    :host { display: block; background: white; border-radius: 8px; padding: 1.5rem; min-width: 360px; box-shadow: 0 8px 32px rgba(0,0,0,0.2); }
    h3 { margin: 0 0 0.5rem; font-size: 1.1rem; }
    p { color: #666; margin: 0 0 1.25rem; }
    .actions { display: flex; gap: 0.5rem; justify-content: flex-end; }
    .destructive { background: #dc2626; color: white; border-color: #dc2626; }
  `,
  template: `
    <h3>Delete permanently?</h3>
    <p>This action cannot be undone.</p>
    <div class="actions">
      <button aspectButton (click)="ref.cancel()">Cancel</button>
      <button aspectButton class="destructive" (click)="ref.action()">Delete</button>
    </div>
  `,
})
class ExampleAlertComponent {
  readonly ref = inject(ALERT_DIALOG_REF);
}

@Component({
  selector: 'app-example-data-alert',
  standalone: true,
  imports: [AspectButton],
  styles: `
    :host { display: block; background: white; border-radius: 8px; padding: 1.5rem; min-width: 360px; box-shadow: 0 8px 32px rgba(0,0,0,0.2); }
    h3 { margin: 0 0 0.5rem; font-size: 1.1rem; }
    p { color: #666; margin: 0 0 1.25rem; }
    .actions { display: flex; gap: 0.5rem; justify-content: flex-end; }
    .destructive { background: #dc2626; color: white; border-color: #dc2626; }
  `,
  template: `
    <h3>Revoke access?</h3>
    <p>Remove all access for <strong>{{ data.userName }}</strong>? They will no longer be able to view or edit any resources.</p>
    <div class="actions">
      <button aspectButton (click)="ref.cancel()">Keep Access</button>
      <button aspectButton class="destructive" (click)="ref.action()">Revoke</button>
    </div>
  `,
})
class ExampleDataAlertComponent {
  readonly ref = inject(ALERT_DIALOG_REF);
  readonly data = inject(ALERT_DIALOG_DATA) as { userName: string };
}
