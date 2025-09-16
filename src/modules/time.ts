const PLAIN = { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } as const;
const text = (s: string) => new Response(s, { headers: PLAIN });

function pick<T>(arr: T[]): T {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return arr[buf[0] % arr.length];
}

function formatTime(tz: string) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: tz,
  }).format(new Date());
}

function cleanLocation(tz: string) {
  const last = tz.split("/").pop() || tz;
  return last.replace(/_/g, " ");
}

function colorCode() {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return 31 + (buf[0] % 6); // 31..36
}

export const handle = (req: Request) => {
  const tzList = Intl.supportedValuesOf("timeZone");
  const tz = pick(tzList);

  const currentTime = formatTime(tz);
  const location = cleanLocation(tz);

  // // Browser? → plain
  // const accept = req.headers.get("Accept") || "";
  // if (accept.includes("text/html")) {
  //   return text(`it is ${currentTime} in ${location}\n`);
  // }

  // CLI → ANSI
  const c = colorCode();
  return text(
    `it is \u001b[${c}m${currentTime}\u001b[0m in \u001b[${c}m${location}\u001b[0m\n`
  );
};
