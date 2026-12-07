// One Line, No Mercy: Roast Your Codebase — the entry program (Node 22,
// standard library only). It writes one line to /output/entry.txt: a
// brutally honest, funny roast of a messy codebase, naming a specific
// flaw. Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The roast, in two beats: the setup (the repo's only documentation) and
// the turn (it is a TODO asking for documentation, written by someone who
// left in 2019). The flaw is specific and true-feeling — every developer
// has opened a repo at 2am and found exactly this comment — and the sting
// is that the person who was supposed to write the docs is seven years
// gone, so the TODO will never be done.
const SETUP = 'The only documentation in the entire repo is a comment that says';
const PUNCHLINE = "'TODO: document this', written by someone who left in 2019.";

const MAX_CHARS = 180;

const line = `${SETUP} ${PUNCHLINE}`;

// The gate's own rules, checked here before the file is written: 1 to 180
// characters, not only white space, exactly one line, no line breaks, no
// leading or trailing white space, no trailing newline.
if (line.length < 1 || line.length > MAX_CHARS) {
  throw new Error(`line is ${line.length} characters (must be 1 to ${MAX_CHARS})`);
}
if (/\n|\r/.test(line)) {
  throw new Error('line must stay a single line');
}
if (line.trim() !== line) {
  throw new Error('line must not start or end with white space');
}
// The judge's criterion 4: one line, no second sentence. Count sentence
// enders — the quoted TODO carries none, so exactly one ender means
// exactly one sentence.
const sentenceEnders = (line.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1) {
  throw new Error(`line has ${sentenceEnders} sentence enders (must be exactly one sentence)`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line, 'utf8');
console.log(`${line.length} characters written to ${join(out, 'entry.txt')}`);
