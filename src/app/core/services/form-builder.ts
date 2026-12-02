import { Injectable, signal, effect } from '@angular/core';
import { FieldType, FormField, FormSchema } from '../models/form-schema.model';

const DEFAULT_SCHEMA: FormSchema = {
  title: 'Cadastro de Candidato',
  description: 'Preencha os dados abaixo para participar do processo seletivo.',
  updatedAt: new Date().toISOString(),
  fields: [
    {
      id: 'field-1',
      type: 'text',
      label: 'Nome completo',
      placeholder: 'Ex.: Antônio Lorran',
      required: true,
    },
    {
      id: 'field-2',
      type: 'email',
      label: 'E-mail profissional',
      placeholder: 'nome@exemplo.com',
      required: true,
    },
    {
      id: 'field-3',
      type: 'select',
      label: 'Área de atuação',
      required: true,
      options: ['Front-End', 'Back-End', 'Full Stack', 'QA / Testes'],
    },
  ],
};

@Injectable({ providedIn: 'root' })
export class FormBuilderService {
  private readonly STORAGE_KEY = 'form_studio_schema_v1';
  readonly schema = signal<FormSchema>(this.loadFromStorage());

  constructor() {
    effect(() => {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.schema()));
    });
  }

  updateMetadata(title: string, description: string): void {
    this.schema.update((curr) => ({
      ...curr,
      title,
      description,
      updatedAt: new Date().toISOString(),
    }));
  }

  addField(type: FieldType): void {
    const labels: Record<FieldType, string> = {
      text: 'Campo de Texto',
      number: 'Campo Numérico',
      email: 'E-mail',
      select: 'Lista de Seleção',
      date: 'Data',
      checkbox: 'Caixa de Confirmação',
    };

    const newField: FormField = {
      id: `field-${Date.now()}`,
      type,
      label: labels[type],
      placeholder: type === 'select' || type === 'checkbox' || type === 'date' ? '' : 'Digite aqui...',
      required: false,
      options: type === 'select' ? ['Opção 1', 'Opção 2'] : undefined,
    };

    this.schema.update((curr) => ({
      ...curr,
      fields: [...curr.fields, newField],
      updatedAt: new Date().toISOString(),
    }));
  }

  updateField(id: string, changes: Partial<FormField>): void {
    this.schema.update((curr) => ({
      ...curr,
      fields: curr.fields.map((f) => (f.id === id ? { ...f, ...changes } : f)),
      updatedAt: new Date().toISOString(),
    }));
  }

  removeField(id: string): void {
    this.schema.update((curr) => ({
      ...curr,
      fields: curr.fields.filter((f) => f.id !== id),
      updatedAt: new Date().toISOString(),
    }));
  }

  moveField(index: number, direction: -1 | 1): void {
    const targetIndex = index + direction;
    this.schema.update((curr) => {
      if (targetIndex < 0 || targetIndex >= curr.fields.length) return curr;
      const copy = [...curr.fields];
      [copy[index], copy[targetIndex]] = [copy[targetIndex], copy[index]];
      return { ...curr, fields: copy, updatedAt: new Date().toISOString() };
    });
  }

  exportJson(): string {
    return JSON.stringify(this.schema(), null, 2);
  }

  importJson(rawJson: string): { success: boolean; error?: string } {
    try {
      const parsed = JSON.parse(rawJson);
      if (!parsed || typeof parsed.title !== 'string' || !Array.isArray(parsed.fields)) {
        return { success: false, error: 'JSON inválido: propriedades "title" e "fields" são obrigatórias.' };
      }

      const validTypes: FieldType[] = ['text', 'number', 'email', 'select', 'date', 'checkbox'];
      const sanitizedFields: FormField[] = parsed.fields.map((item: Partial<FormField>, idx: number) => ({
        id: item.id || `field-${Date.now()}-${idx}`,
        type: validTypes.includes(item.type as FieldType) ? (item.type as FieldType) : 'text',
        label: typeof item.label === 'string' && item.label.trim() ? item.label : `Campo ${idx + 1}`,
        placeholder: typeof item.placeholder === 'string' ? item.placeholder : '',
        required: Boolean(item.required),
        options:
          item.type === 'select'
            ? Array.isArray(item.options) && item.options.length
              ? item.options.map(String)
              : ['Opção 1']
            : undefined,
      }));

      this.schema.set({
        title: parsed.title,
        description: typeof parsed.description === 'string' ? parsed.description : '',
        fields: sanitizedFields,
        updatedAt: new Date().toISOString(),
      });

      return { success: true };
    } catch {
      return { success: false, error: 'Erro de sintaxe: verifique se o JSON está bem formatado.' };
    }
  }

  resetDefault(): void {
    this.schema.set({ ...DEFAULT_SCHEMA, updatedAt: new Date().toISOString() });
  }

  private loadFromStorage(): FormSchema {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.title === 'string' && Array.isArray(parsed.fields)) {
          return parsed;
        }
      }
    } catch {
      // Retorna schema padrão em caso de erro de leitura
    }
    return DEFAULT_SCHEMA;
  }
}
