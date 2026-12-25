# PROMPT//CLASH

## Try it now
Double-click index.html. Solo modes work with the rough offline judge.

## Turn on the AI judge (Windows PowerShell)
1. Install Node.js LTS from nodejs.org, then reopen PowerShell.
2. Get a Gemini API key from Google AI Studio.
3. In this folder run `npx vercel` and follow the login questions.
4. Run `npx vercel env add GEMINI_API_KEY` (paste the key, select all environments).
5. Run `npx vercel --prod` and open the link it prints.

## Put it on GitHub
Create an empty repo called prompt-clash on github.com, then:

    git init
    git add .
    git commit -m "first version"
    git branch -M main
    git remote add origin https://github.com/danieltheparasite/prompt-clash.git
    git push -u origin main

## Live duel
One player creates a room and sends the code; the other joins. Needs internet.

## Limits
Rank is saved in your browser only, and can be edited by the player. League rivals are bots.
A global leaderboard needs a database and server-side scoring. Add rate limits before sharing widely, since each judgement uses your API quota.
