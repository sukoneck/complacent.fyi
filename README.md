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
