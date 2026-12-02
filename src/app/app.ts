import { Component, signal } from '@angular/core';
import { FormEditor } from './features/editor/form-editor/form-editor';
import { ActiveTab, Navbar } from './shared/components/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, FormEditor],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly activeTab = signal<ActiveTab>('editor');
  readonly isJsonModalOpen = signal(false);
}
