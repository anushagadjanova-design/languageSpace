# Language Space — compact GitHub package

This compact edition keeps the frontend in one file so it is easier to upload using GitHub's web interface.

## Files

- `index.html` — complete responsive frontend (HTML, CSS and JavaScript in one file).
- `package.json` — project metadata and start command.
- `server.js` — small Node.js server for Render Web Service.
- `README.md` — these instructions.

No Supabase, PostgreSQL, Netlify, build step, or third-party npm packages are required at this stage.

## Upload to GitHub

1. Open your `languageSpace` repository.
2. Choose **Add file → Upload files**.
3. Upload these four files directly into the repository root. Do not create another nested folder.
4. Commit the changes to the `main` branch.

The root of the repository must look like this:

```text
index.html
package.json
server.js
README.md
```

## Render settings

Use **New → Web Service**, connect the GitHub repository, and set:

- Runtime: `Node`
- Branch: `main`
- Build Command: `npm install`
- Start Command: `npm start`
- Instance: Free for the first test, if available in your account

Render supplies the `PORT` environment variable automatically. Do not add a fixed PORT variable.

## Current functionality and data

- Responsive dark-premium interface.
- Chinese and English areas are separate.
- Initial language selection and language switching.
- Demo dashboard, word dictionary, word search and part-of-speech filters.
- Browser speech playback when a suitable voice is available.
- Basic grammar topic cards and short quiz activities.
- Teacher profiles: Anush (Chinese) and Sarvinoz (English).
- Favorites, chosen language and a small amount of learning state are stored in the current browser using localStorage.

This is a functional frontend prototype. It does not yet provide real user accounts, cloud sync, a complete verified HSK 3.0 vocabulary corpus, or the full CEFR A1–B2 word list. Those require later content and database work. Browser-local data does not move between devices and may be lost when browser storage is cleared.
