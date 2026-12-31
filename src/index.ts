import { handle as hello } from "./modules/hello";
import { handle as help } from "./modules/help";
import { handle as home } from "./modules/home";
import { handle as ip } from "./modules/ip";
import { handle as time } from "./modules/time";
import { handle as unravel } from "./modules/unravel";

type Handler = (req: Request, browser?: boolean) => Response | Promise<Response>;

export const oops = () =>
    new Response("whoopsies\n", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });

export const redirect = (location: string, status: number = 307) =>
    new Response(null, { status, headers: { "Location": location } });

export const text = (content: string, init?: ResponseInit) =>
    new Response(content, { headers: { "content-type": "text/plain; charset=utf-8" }, ...init });

export const website = (content: string, init?: ResponseInit) =>
    new Response(content, { headers: { "content-type": "text/html; charset=utf-8" }, ...init });

export function color() {
    // To use this with text(): \u001b[${color()}m <content> \u001b[0m
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return 31 + (buf[0] % 6); // 31..36
}

const routes: Record<string, Handler> = {
    "/hello": hello,
    "/help": help,
    "/": home,
    "/ip": ip,
    "/time": time,
    "/unravel": unravel,
};

// These live on their own subdomains, so they get linked to instead of routed.
const sites = {
    driftwood: { url: "https://driftwood.complacent.fyi" },
    fields: { url: "https://fields.complacent.fyi" },
    rotate: { url: "https://rotate.complacent.fyi" },
};

export const config = {
    bloops: {
        hello: "",
        help: "",
        home: Object.fromEntries([
            ...Object.keys(routes).filter(k => k !== "/").map(k => [k.slice(1), k]),
            ...Object.entries(sites).map(([k, { url }]) => [k, url]),
        ].sort()) as Record<string, string>,
        ip: "",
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
        const browser = ((req.headers.get("accept") || "").includes("text/html")) ? true : false;
        const path = new URL(req.url).pathname;

        const res = path.startsWith("/config") ? Response.json(config)
            : routes[path] ? await routes[path](req, browser)
            : oops();

        // src/assets/_headers only covers static files, so set the same header here.
        res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive, nosnippet, noimageindex");
        return res;
    }
};
