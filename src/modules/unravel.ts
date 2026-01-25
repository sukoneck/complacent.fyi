import html from '../assets/websites/unravel/index.html';
import { text, website } from '..';

export const handle = (req: Request, browser?: boolean) => {
    if (browser) {
        return website(html);
    } else {
        return text(`website → ${new URL(req.url).origin}/unravel\n`);
    }
}
