# Lanternhaven backend (RunCloud — PHP + MySQL)

A 1-file API (`api.php`) + one MySQL table that lets a player's save follow them
across browsers/devices. Identity = **nickname + age** (no passwords). The app
still keeps a full local copy (localStorage), so it works instantly and offline;
the server is a background sync.

## One-time setup on RunCloud

1. **Create a Web Application** (PHP) on your server — e.g. domain
   `lanternhaven.yourdomain.com`. Note its **web root** (e.g.
   `/home/runcloud/webapps/lanternhaven/`).
2. **Create a Database + Database User** in RunCloud, attach the user to the DB.
3. **Run the schema:** open the DB (RunCloud → Database → phpMyAdmin/Adminer, or
   `mysql`) and paste `schema.sql`.
4. **Drop in the API:** upload `api.php` to the web root. Copy
   `config.example.php` → `config.php` (in the same folder) and fill in the DB
   name / user / password from step 2.
5. **Upload the app:** put the built front-end (`dist/` contents:
   `index.html` + `assets/`) into the **same web root**, so the app and the API
   share one origin (the app calls `/api.php` — no CORS needed).
6. **Enable SSL** (RunCloud → SSL/TLS → Let's Encrypt) so it loads over HTTPS.

Final web root looks like:

```
/web-root/
├─ index.html          # the app
├─ assets/             # app js/css
├─ api.php             # the backend
└─ config.php          # your DB creds (NOT committed)
```

## Updating the app later

Re-run `npm run build` locally and re-upload `dist/` (index.html + assets/) to
the web root. `api.php` / the DB stay put; her saved data is untouched.

## Notes

- `nickname + age` is an **identifier, not a secret** — anyone who knows a
  player's combo can load/overwrite that save. That's the intended "no-auth"
  design; for a single-family server it's fine.
- All a player's data (settings, progress, decorated world, and the practice
  attempt-log) is stored as one JSON blob in the `players.data` column — handy
  to inspect, easy to back up (`mysqldump`), simple to reset (`DELETE` a row).
- If you ever host the API on a *different* origin than the app, set
  `VITE_API_BASE` at build time to the API URL and add CORS headers to `api.php`.
