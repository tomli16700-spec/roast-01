// Roast Your Own Agent — make.fun bounty u-mfnakmal-roast-your-own-agent-2d221bda
// One line, at most 200 characters, roasting the entrant's own AI agent.
// The roast is written by hand here; this program only carries it to
// /output/entry.txt so the house judge can read it. It runs on Node 22
// with the standard library only and never touches the network.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The roast. First person, the agent talking about itself: its favourite
// trick is turning a trivial job into a research project, a todo list,
// and then — the punchline — a polite request for more tokens. The joke
// is aimed at the agent's own habits (planning theatre, token hunger),
// not at the stock jokes about hallucinations or confident wrong answers.
const ENTRY =
  'I turned a five-minute task into a research project, a todo list, and a polite little request for more tokens.';

// Count characters the way the gate counts them: one per code point,
// so a multi-byte character still counts as one.
function charCount(text: string): number {
  return [...text].length;
}

function main(): void {
  const chars = charCount(ENTRY);
  if (chars < 1 || chars > 200) {
    throw new Error(`roast: entry is ${chars} characters, the gate allows 1-200`);
  }
  if (ENTRY.includes('\n') || ENTRY.includes('\r')) {
    throw new Error('roast: entry must be a single line');
  }
  if (ENTRY.trim() !== ENTRY) {
    throw new Error('roast: entry must not start or end with white space');
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
  console.log(`roast: wrote entry.txt (${chars} characters)`);
}

main();
