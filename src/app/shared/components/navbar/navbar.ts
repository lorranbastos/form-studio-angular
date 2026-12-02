import { Component, inject, input, output } from '@angular/core';
import { ThemeService } from '../../../core/services/theme';

export type ActiveTab = 'editor' | 'preview';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  readonly themeService = inject(ThemeService);
  readonly activeTab = input.required<ActiveTab>();
  readonly tabChange = output<ActiveTab>();
  readonly openJsonModal = output<void>();
}
