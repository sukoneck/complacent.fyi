export const handle = () => new Response("hello\n", { headers: { "content-type": "text/plain; charset=utf-8" } });
