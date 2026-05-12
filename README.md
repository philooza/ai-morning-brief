# AI Morning Brief

A Next.js App Router MVP for a daily AI signal dashboard. It ranks live items from Hacker News and GitHub, includes fallback editorial watch items, exposes `/api/brief`, and is ready for Supabase Auth/preferences.

## Local development

```bash
npm install
npm run dev
```

## Environment

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Supabase

Run `supabase-schema.sql` in the Supabase SQL editor after the project is created. Google OAuth must be configured in Supabase Auth before `/login` works in production.
