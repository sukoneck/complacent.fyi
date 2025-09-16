# 🫥
### Use

https://complacent.fyi

```sh
curl complacent.fyi/hello
curl complacent.fyi/time
curl complacent.fyi/ip
```

### Deploy

commits to main are deployed to heroku

```sh
# build local
go mod tidy && go build && ./complacent

# tail logs
heroku login && heroku logs --tail --app complacent
```




## Run locally
```sh
npm i -D wrangler
npx wrangler dev
```

## Deploy
```sh
npx wrangler deploy
```

### Notes
- The `website/` folder is served as static assets.
- API endpoints: `/hello`, `/ip`, `/time`, `/rand`, `/unravel`, `/config/{landing|unravel}`.
- Env vars for `/config/unravel` come from `[vars]` in `wrangler.toml`.

## Run locally
```sh
npm i -D wrangler
npx wrangler dev
```

## Deploy
```sh
npx wrangler deploy
```

### Notes
- The `website/` folder is served as static assets (no code changes to your HTML/CSS files).
- API endpoints: `/hello`, `/ip`, `/time`, `/rand`, `/unravel`, and `/config/{landing|unravel}`.
- Env vars for `/config/unravel` come from `[vars]` in `wrangler.toml`.
