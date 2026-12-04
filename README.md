# FormStudio — Dynamic Form Builder

Aplicação web desenvolvida em **Angular** e **TypeScript** para criação, configuração, validação e pré-visualização dinâmica de formulários a partir de esquemas estruturados em JSON.

## ✨ Funcionalidades

- **Editor Dinâmico de Campos:** Adição, edição, reordenação e remoção de campos (`text`, `email`, `number`, `select`, `date` e `checkbox`), além da configuração de metadados e obrigatoriedade.
- **Pré-visualização Interativa (`ReactiveFormsModule`):** Geração automática de `FormGroup` e `FormControl` em tempo real com regras de validação (`required`, `email`, `requiredTrue`), mensagens de erro contextuais e exibição do payload JSON submetido.
- **Importação e Exportação JSON:** Modal dedicado para copiar o esquema atual para a área de transferência, baixar como arquivo `.json` ou importar esquemas externos (via upload de arquivo ou texto) com sanitização e validação de estrutura.
- **Gerenciamento de Estado e Temas:** Estado reativo construído com **Angular Signals** (`signal` e `effect`), persistência automática no `LocalStorage` e alternância entre temas **Dark** e **Light** via CSS Custom Properties.

## 🏗️ Arquitetura do Projeto

```text
src/app/
├── core/
│   ├── models/        # Contratos e tipagens do esquema (FormSchema, FormField)
│   └── services/      # Estado reativo, LocalStorage, validação JSON e temas
├── features/
│   ├── editor/        # Paleta de componentes e configuração dos campos
│   ├── preview/       # Renderização dinâmica e validação com Reactive Forms
│   └── json-modal/    # Importação e exportação de esquemas JSON
└── shared/
    └── components/    # Barra de navegação, abas e alternador de tema

    🛠️ Tecnologias Utilizadas:

Angular (Standalone Components, Signals, Control Flow @if / @for / @switch)

TypeScript

Reactive Forms

CSS3 (CSS Variables, Grid & Flexbox)

Web Storage & File APIs (LocalStorage, Blob, Clipboard)


🚀 Como executar localmente
Clone o repositório:

Bash
git clone [https://github.com/lorranbastos/form-studio-angular.git](https://github.com/lorranbastos/form-studio-angular.git)
Acesse a pasta e instale as dependências:

Bash
cd form-studio-angular
npm install
Inicie o servidor de desenvolvimento:

Bash
ng serve
Acesse http://localhost:4200/ no navegador.
