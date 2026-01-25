import { config, text, website } from '..';

export const handle = async (req: Request, browser?: boolean) => {
    if (browser) {
        return website(await fetch(config.bloops.rotate.url).then(res => res.text()));
    } else {
        return text(`website → ${new URL(req.url).origin}/rotate\n`);
    }
}
