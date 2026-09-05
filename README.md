# Aaron-Portfolio

Personal portfolio site built with React 19, Vite and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Contact form

The contact form posts to [Formspree](https://formspree.io). Create a free form there, then:

```bash
cp .env.example .env.local
```

and set `VITE_FORMSPREE_ID` to your form ID (the part after `/f/` in the endpoint URL). Without it,
submissions fail and the form shows an error pointing visitors at the email address instead.
