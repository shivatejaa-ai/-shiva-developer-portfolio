# Shiva Teja — Developer Portfolio

A responsive, dark-themed React portfolio built with Vite and Lucide icons.

## Run locally

1. Install Node.js (LTS).
2. Extract this project.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
npm run preview
```

The production website is generated in the `dist/` folder.

## Before publishing — personalize these details

Open `src/App.jsx` and update the `profile` object:

- `email`
- `github`
- `linkedin`
- `location` if you want a different location label

Also update:
- Internship dates in the `experience` array.
- Project repository URLs in each project's `github` field.
- Add project demo URLs in each project's `demo` field if available.
- Verify the project descriptions and technology lists accurately reflect your contribution.
- Add your resume PDF to `public/` and add a Resume link in the navigation or hero if desired.

## Deploy

### Vercel
1. Push this folder to a GitHub repository.
2. Sign in to Vercel and import the repository.
3. Keep the framework preset as **Vite**.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

## Notes

This starter intentionally uses placeholders for contact links, internship dates and project repository links. Replace them before sharing the portfolio with recruiters.
