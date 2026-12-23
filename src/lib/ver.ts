import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

// A file's address with a short fingerprint of its content (photos/x.jpg?v=1a2b3c4d).
// When a file is replaced, its address changes too, so browsers never show an old cached copy.
// Used at build time only.
export const ver = (path: string) => {
  try { return `${path}?v=${createHash('sha1').update(readFileSync(join(process.cwd(), 'public', path))).digest('hex').slice(0, 8)}`; }
  catch { return path; }
};
