# 🫥

## Use

[complacent.fyi](https://complacent.fyi) ***&*** `curl -L complacent.fyi`

## Notes

- Local development with `npx wrangler dev --local`
- Deploys when committed to `main` or `npx wrangler deploy`
- Cloudflare ASSETS serve at one dir depth eg. `assets/home/index.html` gets served at `localhost/home`. To force API routing we use the additional depth. We still use ASSETS because we want the assets available eg. for sourcing `style.css`.
