export const handle = (req: Request) => {
  const ip = req.headers.get("CF-Connecting-IP") ?? "unknown";
  const v4 = ip.startsWith("::ffff:") ? ip.slice(7) : ip; // unwrap v4-mapped v6
  return new Response(v4 + "\n", { headers: { "content-type": "text/plain; charset=utf-8" } });
};
