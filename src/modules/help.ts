import { config, text } from '..';

export const handle = (req: Request, browser?: boolean) => {
  if (browser) {
    return text(`No wrong answers. Also, try this:\n\n   curl -sL ${new URL(req.url).origin}`);
  } else {
    const origin = new URL(req.url).origin;
    return text(config.bloops.home.map(k => `${origin}/${k}\n`).join(''));
  }
}
