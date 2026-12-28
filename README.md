# Prompt Imperium
## Setup
1. Supabase SQL Editor: run setup.sql (safe to run again).
2. Authentication > Email: turn off "Confirm email".
3. Vercel environment variables: SUPABASE_SECRET_KEY, GEMINI_API_KEY.
4. Push to GitHub. Open /api/game on the site: it should say "ok": true. /api/game?test=judge checks the judge.

Optional: GEMINI_MODEL, JUDGE_PASSES=1 (halves judge quota use).
For many players at once, enable billing for the Gemini key.
