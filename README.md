# Prompt Imperium
## Setup
1. Supabase SQL Editor: run supabase.sql (first time only), then fairplay.sql (safe to re-run).
2. Authentication > Email: turn off "Confirm email".
3. Vercel environment variables: SUPABASE_SECRET_KEY, GEMINI_API_KEY.
4. Push to GitHub. Open /api/game on the site: it should say "ok": true.

## Optional variables
- GEMINI_MODEL (default gemini-flash-lite-latest)
- JUDGE_PASSES=1 halves judge quota use, at some cost to consistency

## 100 players at once
Enable billing for the Gemini key first. The free quota is far too small.
