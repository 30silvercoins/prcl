# Prompt Imperium setup
1. Supabase SQL Editor: run supabase.sql (first time only), then fairplay.sql.
2. Authentication > Email: turn off "Confirm email".
3. Vercel > Project > Settings > Environment Variables:
   - SUPABASE_URL: https://itsnhxyfobrluoupmvyt.supabase.co
   - SUPABASE_SECRET_KEY: the sb_secret_... key (never put it in a file)
   - GEMINI_API_KEY
4. Push to GitHub, then redeploy.
