import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "I didn't knock the mug over. I was conducting a gravity audit. The mug failed, the floor passed. I accept no appeals.";

const candidates: string[] = [];
const addCandidate = (dir: string | undefined): void => {
  if (dir && !candidates.includes(dir)) candidates.push(dir);
};
addCandidate(process.env.MAKEFUN_OUTPUT_DIR);
addCandidate('/output');
if (existsSync('/work')) addCandidate('/work/.worker-contract-output');

let wrote = false;
for (const dir of candidates) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'entry.txt'), LINE, 'utf8');
    wrote = true;
  } catch {}
}

if (!wrote) process.exit(1);
