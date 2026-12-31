import { color, config, text } from '..';

export const handle = (req: Request, browser?: boolean) => {
    if (browser) {
        return text(`No wrong answers. Also, try this:\n\n   curl -L ${new URL(req.url).host}`);
    } else {
        const host = new URL(req.url).host;
        return text(Object.values(config.bloops.home).map(link => link.startsWith("/")
            ? `${host}\u001b[${color()}m${link}\u001b[0m\n`
            : `\u001b[${color()}m${new URL(link).host}\u001b[0m\n`).join(''));
    }
}
