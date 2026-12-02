export type FieldType = 'text' | 'number' | 'email' | 'select' | 'date' | 'checkbox';

export type ThemeMode = 'dark' | 'light';

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
}

export interface FormSchema {
  title: string;
  description: string;
  fields: FormField[];
  updatedAt: string;
}
