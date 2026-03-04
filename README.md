# Resume Builder Frontend

This repository contains a scalable React + Vite frontend for a resume generation platform similar to FlowCV. The application allows users to select templates, edit resume content, customize styles, and download a multi-page PDF—all without a backend.

## Key Features ✅
- **Template selection** with live previews
- **Real-time editor** with form input, drag‑and‑drop ordering, and Redux synchronization
- **Dynamic theming** (colors & fonts) stored in Redux and reflected instantly via CSS variables
- **Two starter templates** (classic and modern) that are completely presentational and consume style state
- **Multi-page support** using CSS print rules and `react-to-print`
- **Modular architecture** with slices for resume, template, and style; schema-driven state validation via Zod
- **Performance optimizations** using `React.memo`, selector-based subscriptions, and memoization

## Tech Stack
- React 19 + Vite
- React Router v6
- Redux Toolkit + React‑Redux
- React Hook Form
- dnd-kit for drag‑and‑drop
- Tailwind CSS with custom gradient and CSS variable support
- react-to-print for PDF export
- react-colorful color pickers
- lucide-react icons
- webfontloader for dynamic fonts

## Getting Started 🚀
```bash
# install dependencies (network access required)
npm install

# start development server
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) and begin building resumes.

If you encounter peer dependency errors, run `npm install --legacy-peer-deps`.

## Project Structure 📁
```
src/
  components/      # editor, preview, common UI parts
  hooks/           # custom hooks (Redux hooks, etc.)
  pages/           # route components (`Templates`, `ResumeCreate`)
  store/           # Redux store, slices, selectors
  templates/       # presentational resume templates
  schema/          # Zod schemas for resume data
  utils/           # helper utilities (gradient, etc.)
  styles/          # additional styling utilities
```

## Extending the App
- Add new templates by creating components in `templates/` and registering them in `TemplatesPage`.
- Add new resume sections by extending the `resumeSlice` and updating the `EditorPanel` form.
- Customize themes via the `styleSlice` and CSS variable system.

---
The focus is on maintainability, clean separation of concerns, and performance over pixel-perfect design. Feel free to build on this foundation for production use.


