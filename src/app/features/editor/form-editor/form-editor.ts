import { UpperCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FieldType } from '../../../core/models/form-schema.model';
import { FormBuilderService } from '../../../core/services/form-builder';

@Component({
  selector: 'app-form-editor',
  standalone: true,
  imports: [UpperCasePipe],
  templateUrl: './form-editor.html',
  styleUrl: './form-editor.css',
})
export class FormEditor {
  readonly fb = inject(FormBuilderService);

  readonly fieldTypes: { type: FieldType; label: string; badge: string }[] = [
    { type: 'text', label: 'Texto', badge: 'Aa' },
    { type: 'email', label: 'E-mail', badge: '@' },
    { type: 'number', label: 'Número', badge: '#' },
    { type: 'select', label: 'Seleção', badge: '▼' },
    { type: 'date', label: 'Data', badge: '📅' },
    { type: 'checkbox', label: 'Checkbox', badge: '☑' },
  ];

  onTitleChange(event: Event): void {
    const title = (event.target as HTMLInputElement).value;
    this.fb.updateMetadata(title, this.fb.schema().description);
  }

  onDescriptionChange(event: Event): void {
    const description = (event.target as HTMLTextAreaElement).value;
    this.fb.updateMetadata(this.fb.schema().title, description);
  }

  onLabelChange(id: string, event: Event): void {
    const label = (event.target as HTMLInputElement).value;
    this.fb.updateField(id, { label });
  }

  onPlaceholderChange(id: string, event: Event): void {
    const placeholder = (event.target as HTMLInputElement).value;
    this.fb.updateField(id, { placeholder });
  }

  onRequiredChange(id: string, event: Event): void {
    const required = (event.target as HTMLInputElement).checked;
    this.fb.updateField(id, { required });
  }

  onOptionsChange(id: string, event: Event): void {
    const raw = (event.target as HTMLInputElement).value;
    const options = raw
      .split(',')
      .map((opt) => opt.trim())
      .filter((opt) => opt.length > 0);
    this.fb.updateField(id, { options });
  }
}
