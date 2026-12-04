import { Component, inject, output, signal } from '@angular/core';
import { FormBuilderService } from '../../../core/services/form-builder';

@Component({
  selector: 'app-json-modal',
  standalone: true,
  templateUrl: './json-modal.html',
  styleUrl: './json-modal.css',
})
export class JsonModal {
  readonly fb = inject(FormBuilderService);
  readonly closeModal = output<void>();

  readonly mode = signal<'export' | 'import'>('export');
  readonly importText = signal('');
  readonly errorMessage = signal<string | null>(null);
  readonly copied = signal(false);

  switchMode(nextMode: 'export' | 'import'): void {
    this.mode.set(nextMode);
    this.errorMessage.set(null);
  }

  async copyJson(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.fb.exportJson());
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      this.errorMessage.set(
        'Não foi possível copiar automaticamente. Selecione o texto e copie manualmente.',
      );
    }
  }

  downloadJson(): void {
    const content = this.fb.exportJson();
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const slug = this.fb
      .schema()
      .title.toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const link = document.createElement('a');
    link.href = url;
    link.download = `${slug || 'form-schema'}.json`;
    link.click();

    URL.revokeObjectURL(url);
  }

  onImportInput(event: Event): void {
    const value = (event.target as HTMLTextAreaElement).value;
    this.importText.set(value);
    this.errorMessage.set(null);
  }

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const text = await file.text();
    this.importText.set(text);
    this.errorMessage.set(null);
    input.value = '';
  }

  applyImport(): void {
    const raw = this.importText().trim();
    if (!raw) {
      this.errorMessage.set('Cole um JSON válido ou selecione um arquivo .json antes de importar.');
      return;
    }

    const result = this.fb.importJson(raw);
    if (!result.success) {
      this.errorMessage.set(result.error || 'Falha ao importar JSON.');
      return;
    }

    this.closeModal.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeModal.emit();
    }
  }
}
