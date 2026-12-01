# Portfolio

Minimal personal portfolio — Vite + React + Tailwind CSS v4.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

## Personalise

- `src/data/site.js` — name, role, bio, email, social links
- `src/data/projects.js` — project cards (replace `#` demo/source links)

The contact form has no backend: it opens the visitor's mail app with the message pre-filled.
To use a form service (Formspree, EmailJS, etc.), replace `handleSubmit` in `src/components/ContactForm.jsx`.
