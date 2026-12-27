# Maslah Academy AI

A study assistant for KCSE students. It answers setbook essay and excerpt questions using passages from the books, and helps with other subjects too.

**Live:** https://maslah-academy.maslahaliow9.workers.dev

## Features
- Setbooks: *The Samaritan*, *Fathers of Nations* and *A Silent Song and Other Stories*
- Ask by typing or by taking a photo of a question
- Saved answers and question history

## Built with
React and Vite, Supabase (sign-in, database and functions), Google Gemini, hosted on Cloudflare Workers.

## Project layout
| Folder | Contents |
|---|---|
| `frontend/` | Web app |
| `supabase/` | Database schema and answer function |
| `script/` | Loads a setbook into the database |

## Run it
```bash
cd frontend
npm install
cp .env.example .env   # add your Supabase URL and public key
npm run dev
```
The answer function needs the `GEMINI_API_KEY` secret set in Supabase. Never commit keys.

## Contact
**Maslah Aliow Abdow**, Kenya
[Portfolio](https://maslah-aliow-abdow.maslahaliow9.workers.dev) · [LinkedIn](https://www.linkedin.com/in/maslah-aliow-abdow-7258a2392) · maslahaliow9@gmail.com

© Maslah Aliow Abdow. All rights reserved.
