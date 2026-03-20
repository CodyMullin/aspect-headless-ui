import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="layout">
      <nav class="sidebar">
        <h2>@aspect-ui/angular</h2>
        <ul>
          @for (link of navLinks; track link.path) {
            <li>
              <a [routerLink]="link.path" routerLinkActive="active">{{ link.label }}</a>
            </li>
          }
        </ul>
      </nav>
      <main class="content">
        <router-outlet />
      </main>
    </div>
  `,
  styles: `
    .layout {
      display: flex;
      min-height: 100vh;
      margin: -2rem;
    }
    .sidebar {
      width: 220px;
      padding: 1.5rem 1rem;
      border-right: 1px solid #e5e5e5;
      background: #fff;
      position: sticky;
      top: 0;
      height: 100vh;
      overflow-y: auto;
    }
    .sidebar h2 {
      font-size: 0.85rem;
      color: #666;
      margin: 0 0 1rem;
      border: none;
      padding: 0;
    }
    .sidebar ul {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .sidebar li a {
      display: block;
      padding: 0.35rem 0.6rem;
      border-radius: 4px;
      color: #1a1a1a;
      text-decoration: none;
      font-size: 0.9rem;
    }
    .sidebar li a:hover {
      background: #f0f0f0;
    }
    .sidebar li a.active {
      background: #3b82f6;
      color: white;
    }
    .content {
      flex: 1;
      padding: 2rem;
      max-width: 720px;
    }
  `,
})
export class AppComponent {
  navLinks = [
    { path: '/alert-dialog', label: 'Alert Dialog' },
    { path: '/avatar', label: 'Avatar' },
    { path: '/banner', label: 'Banner' },
    { path: '/button', label: 'Button' },
    { path: '/checkbox', label: 'Checkbox' },
    { path: '/color-picker', label: 'Color Picker' },
    { path: '/dialog', label: 'Dialog' },
    { path: '/drawer', label: 'Drawer' },
    { path: '/form-field', label: 'Form Field' },
    { path: '/menu', label: 'Menu' },
    { path: '/meter', label: 'Meter' },
    { path: '/radio-group', label: 'Radio Group' },
    { path: '/popover', label: 'Popover' },
    { path: '/select', label: 'Select' },
    { path: '/separator', label: 'Separator' },
    { path: '/slider', label: 'Slider' },
    { path: '/switch', label: 'Switch' },
    { path: '/toast', label: 'Toast' },
    { path: '/toggle', label: 'Toggle' },
    { path: '/tooltip', label: 'Tooltip' },
  ];
}
