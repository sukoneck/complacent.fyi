import { color, config, text } from '..';

export const handle = (req: Request, browser?: boolean) => {
    if (browser) {
        return text(`No wrong answers. Also, try this:\n\n   curl -sL ${new URL(req.url).origin}`);
    } else {
        const host = new URL(req.url).host;
        return text(config.bloops.home.map(k => `${host}\u001b[${color()}m/${k}\u001b[0m\n`).join(''));
    }
}
