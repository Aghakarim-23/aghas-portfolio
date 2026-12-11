# Portfolio

Minimal personal portfolio — Vite + React + Tailwind CSS v4.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

## Personalise

- `src/data/site.js` — name, role, bio, email, social links
- `src/data/projects.js` — project cards (replace `#` demo/source links; use `to` for an internal route)
- `src/data/love.js` — texts for the `/aghakarim-aynur` page; photos go in `public/aghakarim-aynur/` (paths listed in `photos`)

Routes use React Router (`BrowserRouter`). When deploying, the host must serve `index.html` for unknown paths (SPA fallback), otherwise `/aghakarim-aynur` returns 404 on refresh. For Netlify this is handled by `public/_redirects`.

The contact form has no backend: it opens the visitor's mail app with the message pre-filled.
To use a form service (Formspree, EmailJS, etc.), replace `handleSubmit` in `src/components/ContactForm.jsx`.
