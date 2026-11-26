import { mkdirSync, writeFileSync } from 'node:fs';
import { excuse, excuseLength, excuseWords } from './excuse.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

// The gate wants 1-140 characters of clean UTF-8 text in entry.txt.
const n = excuseLength();
const words = excuseWords();
if (n < 1 || n > 140) {
  throw new Error(`excuse is ${n} characters, outside the 1-140 gate`);
}
if (words > 20) {
  throw new Error(`excuse has ${words} words, above the twenty-word judge brief`);
}
if (excuse !== excuse.trim()) {
  throw new Error('excuse must carry no leading or trailing whitespace');
}
if (/[\u0000-\u001f\u007f\u2028\u2029]/.test(excuse)) {
  throw new Error('excuse must be a single clean line with no control characters');
}
// A hurried text has no sign-off and no threadbare excuse the manager knows by heart.
if (/grandma|grandmother|flat tyre|fever|sincere(ly)?[, ]|!/i.test(excuse)) {
  throw new Error('excuse carries a cliche or a sign-off the judge will discount');
}

writeFileSync(`${outDir}/entry.txt`, excuse, 'utf8');
