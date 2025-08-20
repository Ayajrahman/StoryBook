# React + TypeScript + Vite + StoryBook


This project contains reusable **React components** built with **TypeScript** and **Tailwind CSS**.  
The goal is to create a **scalable UI component library** that can be used across projects.  

Currently implemented components:  
1. **InputField**  
2. **DataTable**


### InputField
A versatile input component with multiple states, variants, and sizes.

#### Features:
- Text input with **label, placeholder, helper text, and error message**
- **States:** Disabled, Invalid, Loading
- **Variants:** Filled, Outlined, Ghost
- **Sizes:** Small, Medium, Large
- **Optional:**  
  - Clear button  
  - Password toggle  
  - Light & Dark theme support  

## Pros
// {interface InputFieldProps {
//   value?: string;
//   onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
//   label?: string;
//   placeholder?: string;
//   helperText?: string;
//   errorMessage?: string;
//   disabled?: boolean;
//   invalid?: boolean;
//   loading?: boolean;
//   variant?: 'filled' | 'outlined' | 'ghost';
//   size?: 'sm' | 'md' | 'lg';
//   type?: 'text' | 'password';
//   clearable?: boolean;
//   showPasswordToggle?: boolean;
//   theme?: 'light' | 'dark';
// }
// Example Usage
// tsx
// Copy
// Edit
// <InputField
//   label="Username"
//   placeholder="Enter your username"
//   helperText="This will be your login ID"
//   variant="outlined"
//   size="md"
//   clearable
// />
// }

#  DataTable
A customizable table component for displaying tabular data.

## Features:
- Display data in a structured table format
- Pagination support
- Sortable columns
- Search functionality
- Custom cell rendering
- Responsive with Tailwind styling

Props
ts
Copy
Edit
interface DataTableProps<T> {
  data: T[];
  columns: {
    key: keyof T;
    header: string;
    sortable?: boolean;
    render?: (value: any, row: T) => React.ReactNode;
  }[];
  pageSize?: number;
  searchable?: boolean;
}



## Project Structure

src/
├── components/
│   ├── InputField.tsx
│   ├── DataTable.tsx
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css

## Getting Started

1️⃣ Install Dependencies
npm install

2️⃣ Run Storybook (for component testing)
npm run storybook

3️⃣ Run Development Server
npm run dev
##  Tech Stack
- React (UI framework)
- TypeScript (static typing)
- Tailwind CSS (styling)
- Storybook (component playground)
## Future Enhancements
Add more input types (number, email, date, etc.)

Enhance DataTable with server-side pagination

Add theme customization support

## Author
Developed by Ayaj 🚀





Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
