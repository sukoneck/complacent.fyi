import { color, config, text, website } from '..';

export const handle = async (req: Request, browser?: boolean) => {
    if (browser) {
        return website(await fetch(config.bloops.rotate.url).then(res => res.text()));
    } else {
        return text(`\u001b[${color()}mwebsite → \u001b[0m${new URL(req.url).host}/rotate\n`);
    }
}
