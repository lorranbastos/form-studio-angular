import { Injectable, signal, effect } from '@angular/core';
import { ThemeMode } from '../models/form-schema.model';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly STORAGE_KEY = 'form_studio_theme';
  readonly theme = signal<ThemeMode>(this.loadInitialTheme());

  constructor() {
    effect(() => {
      const current = this.theme();
      document.documentElement.setAttribute('data-theme', current);
      localStorage.setItem(this.STORAGE_KEY, current);
    });
  }

  toggleTheme(): void {
    this.theme.update((t) => (t === 'dark' ? 'light' : 'dark'));
  }

  private loadInitialTheme(): ThemeMode {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  }
}
