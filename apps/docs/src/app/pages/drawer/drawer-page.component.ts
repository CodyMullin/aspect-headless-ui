import { Component, inject, signal } from '@angular/core';
import {
  AspectDrawerRoot, AspectDrawerTrigger, AspectDrawerPortal,
  AspectDrawerOverlay, AspectDrawerContent, AspectDrawerTitle,
  AspectDrawerDescription, AspectDrawerClose,
  DrawerService, DrawerRef, DRAWER_REF, DRAWER_DATA,
} from '@aspect-ui/angular/drawer';
import { AspectButton } from '@aspect-ui/angular/button';

@Component({
  selector: 'app-drawer-page',
  standalone: true,
  imports: [
    AspectDrawerRoot, AspectDrawerTrigger, AspectDrawerPortal,
    AspectDrawerOverlay, AspectDrawerContent, AspectDrawerTitle,
    AspectDrawerDescription, AspectDrawerClose, AspectButton,
  ],
  template: `
    <h1>Drawer</h1>
    <p>Slide-out panel with focus trapping, scroll lock, and portal rendering. Supports both template-driven and service-driven usage.</p>

    <h2>Basic (Template)</h2>
    <section class="demo">
      <div aspectDrawerRoot>
        <button aspectDrawerTrigger aspectButton>Open Drawer</button>
        <ng-template aspectDrawerPortal>
          <div aspectDrawerOverlay class="overlay"></div>
          <div aspectDrawerContent class="drawer">
            <h3 aspectDrawerTitle>Settings</h3>
            <p aspectDrawerDescription>Adjust your preferences below.</p>
            <button aspectDrawerClose aspectButton>Close</button>
          </div>
        </ng-template>
      </div>
    </section>

    <h2>Left Side (Template)</h2>
    <section class="demo">
      <div aspectDrawerRoot side="left">
        <button aspectDrawerTrigger aspectButton>Open Left Drawer</button>
        <ng-template aspectDrawerPortal>
          <div aspectDrawerOverlay class="overlay"></div>
          <div aspectDrawerContent class="drawer left">
            <h3 aspectDrawerTitle>Navigation</h3>
            <p aspectDrawerDescription>Browse the app sections.</p>
            <nav>
              <ul>
                <li>Dashboard</li>
                <li>Profile</li>
                <li>Settings</li>
              </ul>
            </nav>
            <button aspectDrawerClose aspectButton>Close</button>
          </div>
        </ng-template>
      </div>
    </section>

    <h2>Service — Open Component</h2>
    <section class="demo">
      <button aspectButton (click)="openServiceDrawer()">Open via Service</button>
      <p>Result: {{ serviceResult() }}</p>
    </section>

    <h2>Service — With Data</h2>
    <section class="demo">
      <button aspectButton (click)="openWithData()">Edit Profile</button>
      <p>Result: {{ dataResult() }}</p>
    </section>

    <h2>Service — Left Side</h2>
    <section class="demo">
      <button aspectButton (click)="openLeftDrawer()">Open Left via Service</button>
    </section>

    <h2>Usage — Template</h2>
    <pre><code>&lt;div aspectDrawerRoot side="right"&gt;
  &lt;button aspectDrawerTrigger&gt;Open&lt;/button&gt;
  &lt;ng-template aspectDrawerPortal&gt;
    &lt;div aspectDrawerOverlay&gt;&lt;/div&gt;
    &lt;div aspectDrawerContent&gt;
      &lt;h3 aspectDrawerTitle&gt;Title&lt;/h3&gt;
      &lt;p aspectDrawerDescription&gt;Description&lt;/p&gt;
      &lt;button aspectDrawerClose&gt;Close&lt;/button&gt;
    &lt;/div&gt;
  &lt;/ng-template&gt;
&lt;/div&gt;</code></pre>

    <h2>Usage — Service</h2>
    <pre><code>const drawer = inject(DrawerService);
const ref = drawer.open(MyComponent, {{ '{' }}
  data: {{ '{' }} name: 'World' {{ '}' }},
  side: 'right',
  closeOnEscape: true,
  closeOnOverlayClick: true,
{{ '}' }});

ref.afterClose.subscribe(result => console.log('closed', result));

// Inside the component:
const ref = inject(DRAWER_REF);
const data = inject(DRAWER_DATA);
ref.close('some result');</code></pre>
  `,
  styles: `
    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.5);
      z-index: 100;
    }
    .drawer {
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      width: 320px;
      background: white;
      z-index: 101;
      padding: 1.5rem;
      box-shadow: -4px 0 16px rgba(0,0,0,0.1);
      overflow-y: auto;
    }
    .drawer.left {
      right: auto;
      left: 0;
      box-shadow: 4px 0 16px rgba(0,0,0,0.1);
    }
    .drawer h3 { margin: 0 0 0.5rem; }
    .drawer p { color: #666; margin: 0 0 1rem; }
    .drawer ul { list-style: none; padding: 0; margin: 0 0 1rem; }
    .drawer li { padding: 0.5rem 0; border-bottom: 1px solid #eee; }
  `,
})
export default class DrawerPageComponent {
  private readonly drawer = inject(DrawerService);

  serviceResult = signal('(none)');
  dataResult = signal('(none)');

  openServiceDrawer(): void {
    const ref = this.drawer.open(ExampleDrawerComponent);
    ref.afterClose.subscribe((result) => {
      this.serviceResult.set(result ? String(result) : 'dismissed');
    });
  }

  openWithData(): void {
    const ref = this.drawer.open(ExampleDataDrawerComponent, {
      data: { name: 'Jane Doe', email: 'jane@example.com' },
    });
    ref.afterClose.subscribe((result) => {
      this.dataResult.set(result ? String(result) : 'cancelled');
    });
  }

  openLeftDrawer(): void {
    this.drawer.open(ExampleDrawerComponent, { side: 'left' });
  }
}

@Component({
  selector: 'app-example-drawer',
  standalone: true,
  imports: [AspectButton],
  styles: `
    :host { display: block; padding: 1.5rem; }
    h3 { margin: 0 0 0.5rem; font-size: 1.1rem; }
    p { color: #666; margin: 0 0 1rem; }
  `,
  template: `
    <h3>Service Drawer</h3>
    <p>This drawer was opened via DrawerService.</p>
    <div style="display:flex;gap:0.5rem">
      <button aspectButton (click)="ref.close()">Cancel</button>
      <button aspectButton (click)="ref.close('confirmed')" style="background:#3b82f6;color:white;border-color:#3b82f6">Confirm</button>
    </div>
  `,
})
class ExampleDrawerComponent {
  readonly ref = inject(DRAWER_REF);
}

@Component({
  selector: 'app-example-data-drawer',
  standalone: true,
  imports: [AspectButton],
  styles: `
    :host { display: block; padding: 1.5rem; }
    h3 { margin: 0 0 0.5rem; font-size: 1.1rem; }
    p { color: #666; margin: 0 0 1rem; }
    .field { margin-bottom: 0.75rem; }
    .field label { display: block; font-size: 0.85rem; font-weight: 500; margin-bottom: 0.25rem; }
    .field input { width: 100%; border: 1px solid #ccc; border-radius: 6px; padding: 0.4rem 0.6rem; font: inherit; box-sizing: border-box; }
  `,
  template: `
    <h3>Edit Profile</h3>
    <div class="field">
      <label>Name</label>
      <input [value]="data.name" #nameInput />
    </div>
    <div class="field">
      <label>Email</label>
      <input [value]="data.email" #emailInput />
    </div>
    <div style="display:flex;gap:0.5rem">
      <button aspectButton (click)="ref.close()">Cancel</button>
      <button aspectButton (click)="ref.close('Saved: ' + nameInput.value)" style="background:#3b82f6;color:white;border-color:#3b82f6">Save</button>
    </div>
  `,
})
class ExampleDataDrawerComponent {
  readonly ref = inject(DRAWER_REF);
  readonly data = inject(DRAWER_DATA) as { name: string; email: string };
}
