import { handle as hello } from "./modules/hello";
import { handle as ip } from "./modules/ip";
import { handle as time } from "./modules/time";

type Handler = (req: Request) => Response | Promise<Response>;

const oops = () => new Response("whoopsies\n", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });

const txt = (s: string, init?: ResponseInit) =>
    new Response(s, { headers: { "content-type": "text/plain; charset=utf-8" }, ...init });

const routes: Record<string, Handler> = {
    "/hello": hello,
    "/ip": ip,
    "/rand": (req) => {
        const pool: Handler[] = [hello, ip, time];
        const h = pool[Math.floor(Math.random() * pool.length)];
        return h(req);
    },
    "/time": time,
    "/unravel": () => txt("https://complacent.fyi/unravel\n"),
};

const config = {
    bloops: {
        hello: "",
        ip: "",
        landing: Object.keys(routes),
        rand: "",
        time: "",
        unravel: {
            mobile: "52",
            browser: "68",
            contents: ["complacently", "🫥", "END"],
        },
    },
};

export default {
    async fetch(req: Request): Promise<Response> {
        const path = new URL(req.url).pathname.replace(/\/$/, "");
        if (path.startsWith("/config")) {
            return Response.json(config);
        }
        return routes[path] ? routes[path](req) : oops();
    },
};
