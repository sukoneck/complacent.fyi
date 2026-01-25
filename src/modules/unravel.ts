import html from '../assets/websites/unravel/index.html';
import { color, text, website } from '..';

export const handle = (req: Request, browser?: boolean) => {
    if (browser) {
        return website(html);
    } else {
        return text(`\u001b[${color()}mwebsite → \u001b[0m${new URL(req.url).host}/unravel\n`);
    }
}
