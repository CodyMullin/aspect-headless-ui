import { Component } from '@angular/core';
import { AspectTooltip, AspectTooltipTrigger, AspectTooltipContent } from '@aspect-ui/angular/tooltip';
import { AspectButton } from '@aspect-ui/angular/button';

@Component({
  selector: 'app-tooltip-page',
  standalone: true,
  imports: [AspectTooltip, AspectTooltipTrigger, AspectTooltipContent, AspectButton],
  template: `
    <h1>Tooltip</h1>
    <p>Floating label that appears on hover or focus with configurable placement and delay.</p>

    <h2>Basic</h2>
    <section class="demo row">
      <span aspectTooltip>
        <button aspectTooltipTrigger aspectButton>Hover me</button>
        <ng-template aspectTooltipContent>
          <span>This is a tooltip</span>
        </ng-template>
      </span>
    </section>

    <h2>Placement</h2>
    <section class="demo row" style="justify-content:center;gap:1rem;padding:3rem 1rem">
      <span aspectTooltip placement="top">
        <button aspectTooltipTrigger aspectButton>Top</button>
        <ng-template aspectTooltipContent>
          <span>Placed on top</span>
        </ng-template>
      </span>

      <span aspectTooltip placement="bottom">
        <button aspectTooltipTrigger aspectButton>Bottom</button>
        <ng-template aspectTooltipContent>
          <span>Placed on bottom</span>
        </ng-template>
      </span>

      <span aspectTooltip placement="left">
        <button aspectTooltipTrigger aspectButton>Left</button>
        <ng-template aspectTooltipContent>
          <span>Placed on left</span>
        </ng-template>
      </span>

      <span aspectTooltip placement="right">
        <button aspectTooltipTrigger aspectButton>Right</button>
        <ng-template aspectTooltipContent>
          <span>Placed on right</span>
        </ng-template>
      </span>
    </section>

    <h2>Custom Delay</h2>
    <section class="demo row">
      <span aspectTooltip [showDelay]="0" [hideDelay]="0">
        <button aspectTooltipTrigger aspectButton>Instant</button>
        <ng-template aspectTooltipContent>
          <span>No delay</span>
        </ng-template>
      </span>

      <span aspectTooltip [showDelay]="1500">
        <button aspectTooltipTrigger aspectButton>Slow (1.5s)</button>
        <ng-template aspectTooltipContent>
          <span>Slow tooltip</span>
        </ng-template>
      </span>
    </section>

    <h2>Rich Content</h2>
    <section class="demo row">
      <span aspectTooltip placement="bottom">
        <button aspectTooltipTrigger aspectButton>Keyboard shortcut</button>
        <ng-template aspectTooltipContent>
          <span>Save file <kbd style="background:#555;padding:0.1rem 0.3rem;border-radius:3px;font-size:0.75rem">&#8984;S</kbd></span>
        </ng-template>
      </span>
    </section>

    <h2>Usage</h2>
    <pre><code>&lt;span aspectTooltip placement="top" [showDelay]="700" [hideDelay]="300"&gt;
  &lt;button aspectTooltipTrigger&gt;Hover me&lt;/button&gt;
  &lt;ng-template aspectTooltipContent&gt;
    &lt;span&gt;Tooltip text&lt;/span&gt;
  &lt;/ng-template&gt;
&lt;/span&gt;</code></pre>
  `,
})
export default class TooltipPageComponent {}
