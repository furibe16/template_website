# Next.js Minimal Template (with Tailwind & i18n)

This is a lightweight Next.js app router template with:

- App route under `src/app/[lang]` (languages: `en`, `es`)
- Minimal layout and home page using TailwindCSS
- Simple dictionary loader under `src/lib/i18n`

## Getting Started

```bash
pnpm install # or npm install / yarn
pnpm dev     # or npm run dev / yarn dev
```

Then open http://localhost:3000. Root `/` redirects to `/en`.

## Structure

- `src/app/layout.tsx`: Root layout (html/body)
- `src/app/[lang]/layout.tsx`: Language layout with header/footer
- `src/app/[lang]/page.tsx`: Home page (reads dictionary)
- `src/components/layout`: Only components used by layout/home
- `src/lib/i18n`: Minimal i18n utilities and dictionaries
- `public/images`: Empty structure tracked with `.gitkeep`

## Notes

- Keep only components used by layout/home.
- Add more languages by creating new dictionaries and extending `Locale`.
