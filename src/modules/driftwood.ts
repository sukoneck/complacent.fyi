import { color, config, oops, redirect, text, type Env } from '..';

// gen-03 is its own assets-only Worker with no public route. Requests under the
// prefix are forwarded to it through the DRIFTWOOD service binding, minus the prefix.
export const handle = async (req: Request, browser?: boolean, env?: Env) => {
    const { prefix } = config.bloops.driftwood;
    const url = new URL(req.url);

    if (!browser && (url.pathname === prefix || url.pathname === `${prefix}/`)) {
        return text(`\u001b[${color()}mwebsite → \u001b[0m${url.host}${prefix}\n`);
    }

    // Trailing slash matters: the gallery links to pieces with "./?seed=…".
    if (url.pathname === prefix) return redirect(`${prefix}/${url.search}`);

    if (!env) return oops();

    const inner = new URL(url);
    inner.pathname = url.pathname.slice(prefix.length) || "/";
    const res = await env.DRIFTWOOD.fetch(new Request(inner, req));

    // The assets Worker redirects relative to its own root (e.g. /gallery.html → /gallery),
    // so put the prefix back on same-origin redirects.
    const location = res.headers.get("location");
    if (!location) return res;
    const target = new URL(location, inner);
    if (target.origin !== inner.origin) return res;

    const headers = new Headers(res.headers);
    headers.set("location", `${prefix}${target.pathname}${target.search}${target.hash}`);
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}
