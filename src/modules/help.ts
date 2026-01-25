import { config } from '../index';
import { text } from '..';

export const handle = async (req: Request) => {
  const origin = new URL(req.url).origin;
  return text(config.bloops.home.map(k => `${origin}/${k}\n`).join(''));
}
