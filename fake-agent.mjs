import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

// This is a deterministic local stand-in for Codex/Claude/etc. It deliberately
// has no shell entry point: the command profile invokes Node with an argv list,
// and the only file it can mutate is this fixture's source file.
const prompt = String(process.env.WS_PROMPT ?? '').trim() || 'unspecified task';
const worktree = process.env.WS_WORKTREE || process.cwd();
const sourcePath = path.join(worktree, 'src', 'message.txt');
const marker = prompt.replace(/[\r\n]+/g, ' ').slice(0, 200);
const existing = await readFile(sourcePath, 'utf8');
const addition = `Agent completed: ${marker}\n`;

if (!existing.includes(addition)) {
  await writeFile(sourcePath, `${existing.replace(/\n*$/, '\n')}${addition}`);
}

