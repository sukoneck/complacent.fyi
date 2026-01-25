import html from '../assets/websites/home/index.html';
import { redirect, website } from '..';

export const handle = (req: Request, browser?: boolean) => {
    if (browser) {
        return website(html);
    } else {
        return redirect('/help');
    }
}
