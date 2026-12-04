import { JsonPipe } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { FormField } from '../../../core/models/form-schema.model';
import { FormBuilderService } from '../../../core/services/form-builder';

@Component({
  selector: 'app-form-preview',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './form-preview.html',
  styleUrl: './form-preview.css',
})
export class FormPreview {
  readonly fb = inject(FormBuilderService);
  readonly submittedData = signal<Record<string, unknown> | null>(null);
  form: FormGroup = new FormGroup({});

  constructor() {
    effect(() => {
      const currentSchema = this.fb.schema();
      this.buildForm(currentSchema.fields);
    });
  }

  private buildForm(fields: FormField[]): void {
    const group: Record<string, FormControl> = {};

    for (const field of fields) {
      const validators: ValidatorFn[] = [];

      if (field.required) {
        validators.push(
          field.type === 'checkbox' ? Validators.requiredTrue : Validators.required
        );
      }

      if (field.type === 'email') {
        validators.push(Validators.email);
      }

      const initialValue = field.type === 'checkbox' ? false : '';
      group[field.id] = new FormControl(initialValue, validators);
    }

    this.form = new FormGroup(group);
  }

  getErrorMessage(field: FormField): string | null {
    const control = this.form.get(field.id);
    if (!control || !control.invalid || (!control.touched && !control.dirty)) {
      return null;
    }

    if (control.hasError('required')) {
      return field.type === 'checkbox'
        ? 'Você precisa marcar esta opção para continuar.'
        : 'Este campo é obrigatório.';
    }

    if (control.hasError('email')) {
      return 'Informe um endereço de e-mail válido.';
    }

    return 'Valor inválido.';
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submittedData.set(this.form.getRawValue());
  }

  onReset(): void {
    this.form.reset();
    this.submittedData.set(null);
  }
}
