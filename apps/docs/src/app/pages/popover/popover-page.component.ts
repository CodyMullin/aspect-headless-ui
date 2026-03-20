import { Component, signal } from '@angular/core';
import { AspectPopover, AspectPopoverTrigger, AspectPopoverContent, AspectPopoverClose } from '@aspect-ui/angular/popover';
import { AspectButton } from '@aspect-ui/angular/button';
import { AspectFormField, AspectLabel } from '@aspect-ui/angular/form-field';
import { AspectInput } from '@aspect-ui/angular/input';

@Component({
  selector: 'app-popover-page',
  standalone: true,
  imports: [
    AspectPopover, AspectPopoverTrigger, AspectPopoverContent, AspectPopoverClose,
    AspectButton, AspectFormField, AspectLabel, AspectInput,
  ],
  template: `
    <h1>Popover</h1>
    <p>Floating panel anchored to a trigger. Closes on outside click or Escape. Supports configurable placement.</p>

    <h2>Basic</h2>
    <section class="demo row">
      <span aspectPopover>
        <button aspectPopoverTrigger aspectButton>Open Popover</button>
        <ng-template aspectPopoverContent>
          <div class="popover-body">
            <p style="margin:0 0 0.5rem;font-weight:600">Info</p>
            <p style="margin:0;color:#666;font-size:0.875rem">This is a popover with some content. Click outside or press Escape to close.</p>
          </div>
        </ng-template>
      </span>
    </section>

    <h2>Placement</h2>
    <section class="demo row" style="justify-content:center;gap:1rem;padding:3rem 1rem">
      <span aspectPopover placement="top">
        <button aspectPopoverTrigger aspectButton>Top</button>
        <ng-template aspectPopoverContent>
          <div class="popover-body">Placed on top</div>
        </ng-template>
      </span>
      <span aspectPopover placement="bottom">
        <button aspectPopoverTrigger aspectButton>Bottom</button>
        <ng-template aspectPopoverContent>
          <div class="popover-body">Placed on bottom</div>
        </ng-template>
      </span>
      <span aspectPopover placement="left">
        <button aspectPopoverTrigger aspectButton>Left</button>
        <ng-template aspectPopoverContent>
          <div class="popover-body">Placed on left</div>
        </ng-template>
      </span>
      <span aspectPopover placement="right">
        <button aspectPopoverTrigger aspectButton>Right</button>
        <ng-template aspectPopoverContent>
          <div class="popover-body">Placed on right</div>
        </ng-template>
      </span>
    </section>

    <h2>With Form</h2>
    <section class="demo row">
      <span aspectPopover placement="bottom-start">
        <button aspectPopoverTrigger aspectButton>Edit Dimensions</button>
        <ng-template aspectPopoverContent>
          <div class="popover-body" style="width:240px">
            <p style="margin:0 0 0.75rem;font-weight:600">Dimensions</p>
            <div aspectFormField>
              <label aspectLabel>Width</label>
              <input aspectInput type="number" placeholder="100" />
            </div>
            <div aspectFormField>
              <label aspectLabel>Height</label>
              <input aspectInput type="number" placeholder="100" />
            </div>
            <button aspectPopoverClose aspectButton style="width:100%">Apply</button>
          </div>
        </ng-template>
      </span>
    </section>

    <h2>With Close Button</h2>
    <section class="demo row">
      <span aspectPopover>
        <button aspectPopoverTrigger aspectButton>Notifications</button>
        <ng-template aspectPopoverContent>
          <div class="popover-body" style="width:260px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem">
              <span style="font-weight:600">Notifications</span>
              <button aspectPopoverClose aspectButton style="padding:0.2rem 0.4rem;font-size:0.75rem">&#10005;</button>
            </div>
            <p style="margin:0;color:#666;font-size:0.875rem">You have 3 unread notifications.</p>
          </div>
        </ng-template>
      </span>
    </section>

    <h2>Usage</h2>
    <pre><code>&lt;span aspectPopover placement="bottom"&gt;
  &lt;button aspectPopoverTrigger&gt;Open&lt;/button&gt;
  &lt;ng-template aspectPopoverContent&gt;
    &lt;div&gt;Popover content&lt;/div&gt;
    &lt;button aspectPopoverClose&gt;Close&lt;/button&gt;
  &lt;/ng-template&gt;
&lt;/span&gt;</code></pre>
  `,
})
export default class PopoverPageComponent {}
