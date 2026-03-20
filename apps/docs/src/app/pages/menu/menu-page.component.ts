import { Component, signal } from '@angular/core';
import {
  AspectMenu, AspectMenuTrigger, AspectMenuContent,
  AspectMenuItem, AspectMenuSeparator, AspectMenuLabel,
} from '@aspect-ui/angular/menu';
import { AspectButton } from '@aspect-ui/angular/button';

@Component({
  selector: 'app-menu-page',
  standalone: true,
  imports: [
    AspectMenu, AspectMenuTrigger, AspectMenuContent,
    AspectMenuItem, AspectMenuSeparator, AspectMenuLabel,
    AspectButton,
  ],
  template: `
    <h1>Menu</h1>
    <p>Dropdown menu with keyboard navigation, typeahead, and WAI-ARIA menu pattern.</p>

    <h2>Basic</h2>
    <section class="demo row">
      <span aspectMenu>
        <button aspectMenuTrigger aspectButton>Actions &#9662;</button>
        <ng-template aspectMenuContent>
          <div aspectMenuItem (click)="lastAction.set('New File')">New File</div>
          <div aspectMenuItem (click)="lastAction.set('Open')">Open</div>
          <div aspectMenuItem (click)="lastAction.set('Save')">Save</div>
        </ng-template>
      </span>
      <span>Last: {{ lastAction() }}</span>
    </section>

    <h2>With Separators and Labels</h2>
    <section class="demo row">
      <span aspectMenu>
        <button aspectMenuTrigger aspectButton>Edit &#9662;</button>
        <ng-template aspectMenuContent>
          <div aspectMenuItem (click)="lastAction.set('Undo')">Undo</div>
          <div aspectMenuItem (click)="lastAction.set('Redo')">Redo</div>
          <div aspectMenuSeparator></div>
          <div aspectMenuLabel>Clipboard</div>
          <div aspectMenuItem (click)="lastAction.set('Cut')">Cut</div>
          <div aspectMenuItem (click)="lastAction.set('Copy')">Copy</div>
          <div aspectMenuItem (click)="lastAction.set('Paste')">Paste</div>
        </ng-template>
      </span>
    </section>

    <h2>With Disabled Items</h2>
    <section class="demo row">
      <span aspectMenu>
        <button aspectMenuTrigger aspectButton>Account &#9662;</button>
        <ng-template aspectMenuContent>
          <div aspectMenuItem (click)="lastAction.set('Profile')">Profile</div>
          <div aspectMenuItem (click)="lastAction.set('Settings')">Settings</div>
          <div aspectMenuItem (click)="lastAction.set('Billing')">Billing</div>
          <div aspectMenuSeparator></div>
          <div aspectMenuItem [disabled]="true">Invite Team (Pro only)</div>
          <div aspectMenuSeparator></div>
          <div aspectMenuItem (click)="lastAction.set('Sign Out')">Sign Out</div>
        </ng-template>
      </span>
    </section>

    <h2>Placement</h2>
    <section class="demo row" style="justify-content:center;gap:1rem">
      <span aspectMenu placement="bottom-start">
        <button aspectMenuTrigger aspectButton>Bottom Start &#9662;</button>
        <ng-template aspectMenuContent>
          <div aspectMenuItem>Item 1</div>
          <div aspectMenuItem>Item 2</div>
          <div aspectMenuItem>Item 3</div>
        </ng-template>
      </span>
      <span aspectMenu placement="bottom-end">
        <button aspectMenuTrigger aspectButton>Bottom End &#9662;</button>
        <ng-template aspectMenuContent>
          <div aspectMenuItem>Item 1</div>
          <div aspectMenuItem>Item 2</div>
          <div aspectMenuItem>Item 3</div>
        </ng-template>
      </span>
      <span aspectMenu placement="top-start">
        <button aspectMenuTrigger aspectButton>Top Start &#9650;</button>
        <ng-template aspectMenuContent>
          <div aspectMenuItem>Item 1</div>
          <div aspectMenuItem>Item 2</div>
          <div aspectMenuItem>Item 3</div>
        </ng-template>
      </span>
    </section>

    <h2>Usage</h2>
    <pre><code>&lt;span aspectMenu placement="bottom-start"&gt;
  &lt;button aspectMenuTrigger&gt;Menu &#9662;&lt;/button&gt;
  &lt;ng-template aspectMenuContent&gt;
    &lt;div aspectMenuItem (click)="doSomething()"&gt;Action&lt;/div&gt;
    &lt;div aspectMenuSeparator&gt;&lt;/div&gt;
    &lt;div aspectMenuLabel&gt;Section&lt;/div&gt;
    &lt;div aspectMenuItem [disabled]="true"&gt;Disabled&lt;/div&gt;
  &lt;/ng-template&gt;
&lt;/span&gt;</code></pre>
  `,
})
export default class MenuPageComponent {
  lastAction = signal('(none)');
}
