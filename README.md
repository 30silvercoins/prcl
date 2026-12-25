# Prompt Imperium

## 1. Accounts, ranks and duels (Supabase)
1. Create a free project at supabase.com.
2. SQL Editor: paste supabase.sql and run it.
3. Authentication > Sign In / Providers > Email: turn OFF "Confirm email".
4. Project Settings > API: copy the Project URL and anon (publishable) key into config.js. Never use the service_role key.

## 2. AI judge and hosting (PowerShell, in this folder)
    npx vercel
    npx vercel env add GEMINI_API_KEY
    npx vercel --prod

## Test a duel
Open the site in a normal window and a private window, with two accounts.

## Before a public launch
Scores and RP are written by the browser, so a determined player can cheat. Move both to a server function first.
