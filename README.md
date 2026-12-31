# 🫥

## Use

[complacent.fyi](https://complacent.fyi) ***&*** `curl -L complacent.fyi`

## Notes

- Local development with `npx wrangler dev --local`
- Deploys when committed to `main` or `npx wrangler deploy`
- Cloudflare ASSETS serve at one dir depth eg. `assets/home/index.html` gets served at `localhost/home`. To force API routing we use the additional depth. We still use ASSETS because we want the assets available eg. for sourcing `style.css`.
- `robots.txt` and `_headers` in `src/assets` keep the site out of search engines. `_headers` only applies to static files, so `src/index.ts` sets the same header on everything else.
