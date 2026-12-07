import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const text =
  'My review for this house, as its cat: the can opener is a toy, the door stays shut, the laptop is now my bed and the 3am zoomies policy is void. You do not own this apartment, I do, and I am leaving it to a family that keeps their bowl full.';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? './output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), text, 'utf8');
