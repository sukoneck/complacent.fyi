import { text } from "..";

export const handle = (req: Request) => {
    const ip = req.headers.get("CF-Connecting-IP") ?? "unknown";
    const v4 = ip.startsWith("::ffff:") ? ip.slice(7) : ip; // unwrap v4-mapped v6
    return text(v4 + "\n");
};
