import { Component, signal } from '@angular/core';
import { FormEditor } from './features/editor/form-editor/form-editor';
import { JsonModal } from './features/json-modal/json-modal/json-modal';
import { FormPreview } from './features/preview/form-preview/form-preview';
import { ActiveTab, Navbar } from './shared/components/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, FormEditor, FormPreview, JsonModal],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly activeTab = signal<ActiveTab>('editor');
  readonly isJsonModalOpen = signal(false);
}
