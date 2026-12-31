# Kodiskarte

A learning game for beginners who want to become full-stack developers. You learn, then you write real code in the browser, and the game checks it.

- **158 levels** (Easy, Intermediate and Hard) in 10 topics: web pages, JavaScript, Git and GitHub, SQL, React, mixing them, backend, testing, Docker and CI, coding alone, and a final project
- **Real practice:** React, SQL and an Express-style API run in the page, with no installation
- **Backend topics:** REST, validation, MVC, logins, password hashing, rate limits, caching, queues, transactions, SQL injection, sessions, tokens, payments, live updates and a server overload simulator
- **Git practice:** clone, pull, conflicts, undo, stash and pull requests, with pretend repositories that behave like real ones
- **Final project:** a clinic booking system where your own table, model, API and page work together
- **See it in real life:** after you run your code, small jeepneys show what happens to the data, when it goes wrong and after your fix
- **Watch my code:** see your own JavaScript or React run one line at a time, with the value of every variable. In React, click your own page and see what each click changes
- **Made to remember:** guess before you run, plan before you code, explain in your own words, and review after 1, 3, 7, 16 and 35 days
- **Interview practice** with 43 common questions

## Play

Download the files and open `index.html`. Progress is saved on your device.

## Login (optional)

1. Make a Supabase project and run `setup/supabase.sql` in its SQL editor.
2. Copy `config.example.js` to `config.js` and add the project URL and the **publishable** key.
3. Open the game from a web address, such as a local server or Vercel.

On Vercel, set `SUPABASE_URL` and `SUPABASE_PUBLIC_KEY` in the project settings instead.

## Made with

Plain HTML, CSS and JavaScript, with three.js, React, Babel, sql.js, Supabase and open fonts in `vendor/` (licenses included).
