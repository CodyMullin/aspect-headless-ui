import { Component } from '@angular/core';
import { AspectAvatarGroup, AspectAvatarRoot, AspectAvatarImage, AspectAvatarFallback } from '@aspect-ui/angular/avatar';

@Component({
  selector: 'app-avatar-page',
  standalone: true,
  imports: [AspectAvatarGroup, AspectAvatarRoot, AspectAvatarImage, AspectAvatarFallback],
  template: `
    <h1>Avatar</h1>
    <p>Image with automatic fallback when the source fails to load.</p>

    <h2>Basic</h2>
    <section class="demo">
      <div aspectAvatarRoot>
        <img aspectAvatarImage src="https://i.pravatar.cc/96?u=demo" width="48" height="48" alt="Demo user" />
        <span aspectAvatarFallback ariaLabel="Demo User">DU</span>
      </div>
    </section>

    <h2>Fallback (broken image)</h2>
    <section class="demo">
      <div aspectAvatarRoot>
        <img aspectAvatarImage src="https://broken.invalid/photo.jpg" width="48" height="48" alt="Broken" />
        <span aspectAvatarFallback ariaLabel="Fallback User">FB</span>
      </div>
    </section>

    <h2>Avatar Group</h2>
    <section class="demo">
      <div aspectAvatarGroup>
        @for (user of team; track user.initials) {
          <div aspectAvatarRoot>
            <img aspectAvatarImage [src]="user.src" width="48" height="48" [alt]="user.name" />
            <span aspectAvatarFallback [ariaLabel]="user.name">{{ user.initials }}</span>
          </div>
        }
      </div>
    </section>

    <h2>Avatar Group — Custom Spacing</h2>
    <section class="demo">
      <div aspectAvatarGroup spacing="-1rem">
        @for (user of team; track user.initials) {
          <div aspectAvatarRoot>
            <img aspectAvatarImage [src]="user.src" width="48" height="48" [alt]="user.name" />
            <span aspectAvatarFallback [ariaLabel]="user.name">{{ user.initials }}</span>
          </div>
        }
      </div>
    </section>

    <h2>Avatar Group — With Overflow Count</h2>
    <section class="demo">
      <div aspectAvatarGroup>
        @for (user of team.slice(0, 3); track user.initials) {
          <div aspectAvatarRoot>
            <img aspectAvatarImage [src]="user.src" width="48" height="48" [alt]="user.name" />
            <span aspectAvatarFallback [ariaLabel]="user.name">{{ user.initials }}</span>
          </div>
        }
        <div aspectAvatarRoot>
          <span aspectAvatarFallback ariaLabel="2 more users">+2</span>
        </div>
      </div>
    </section>

    <h2>Standalone Avatars</h2>
    <section class="demo row">
      @for (user of team; track user.initials) {
        <div aspectAvatarRoot>
          <img aspectAvatarImage [src]="user.src" width="48" height="48" [alt]="user.name" />
          <span aspectAvatarFallback [ariaLabel]="user.name">{{ user.initials }}</span>
        </div>
      }
    </section>

    <h2>Usage</h2>
    <pre><code>&lt;!-- Single avatar --&gt;
&lt;div aspectAvatarRoot&gt;
  &lt;img aspectAvatarImage src="photo.jpg" alt="User" /&gt;
  &lt;span aspectAvatarFallback ariaLabel="User Name"&gt;UN&lt;/span&gt;
&lt;/div&gt;

&lt;!-- Avatar group (overlapping) --&gt;
&lt;div aspectAvatarGroup spacing="-0.75rem"&gt;
  &lt;div aspectAvatarRoot&gt;...&lt;/div&gt;
  &lt;div aspectAvatarRoot&gt;...&lt;/div&gt;
  &lt;div aspectAvatarRoot&gt;
    &lt;span aspectAvatarFallback&gt;+3&lt;/span&gt;
  &lt;/div&gt;
&lt;/div&gt;</code></pre>
  `,
})
export default class AvatarPageComponent {
  team = [
    { name: 'Alice', initials: 'AL', src: 'https://i.pravatar.cc/96?u=alice' },
    { name: 'Bob', initials: 'BO', src: 'https://i.pravatar.cc/96?u=bob' },
    { name: 'Carol', initials: 'CA', src: 'https://i.pravatar.cc/96?u=carol' },
    { name: 'Dave', initials: 'DA', src: 'https://broken.invalid/dave.jpg' },
    { name: 'Eve', initials: 'EV', src: 'https://i.pravatar.cc/96?u=eve' },
  ];
}
