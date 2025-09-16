export const handle = (req: Request) => {
  const ip = req.headers.get("CF-Connecting-IP") ?? "unknown";
  return new Response(ip + "\n", { headers: { "content-type": "text/plain; charset=utf-8" } });
};
